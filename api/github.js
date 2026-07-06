export default async function handler(request, response) {
  // Hanya ijinkan metode GET
  if (request.method !== 'GET') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  // Mengambil token dari Vercel Environment Variables
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

  if (!GITHUB_TOKEN) {
    return response.status(500).json({ error: 'GitHub Token is not configured' });
  }

  try {
    // Contoh melakukan Fetch ke GitHub GraphQL API
    const githubResponse = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GITHUB_TOKEN}`, // Token disisipkan di sini (aman di sisi server)
      },
      body: JSON.stringify({
        // Query GraphQL untuk mengambil profil user, repo yang di-pin, dan kontribusi
        query: `
          query {
            viewer {
              login
              name
              contributionsCollection {
                contributionCalendar {
                  totalContributions
                  weeks {
                    contributionDays {
                      contributionCount
                      date
                    }
                  }
                }
              }
              pinnedItems(first: 6, types: REPOSITORY) {
                nodes {
                  ... on Repository {
                    name
                    description
                    url
                    stargazerCount
                    forkCount
                    primaryLanguage {
                      name
                      color
                    }
                  }
                }
              }
            }
          }
        `
      })
    });

    if (!githubResponse.ok) {
      throw new Error(`GitHub API error: ${githubResponse.statusText}`);
    }

    const data = await githubResponse.json();
    
    // Kembalikan data ke Frontend (tanpa mengekspos token)
    return response.status(200).json(data);
  } catch (error) {
    console.error('Error fetching GitHub API:', error);
    return response.status(500).json({ error: 'Internal Server Error' });
  }
}
