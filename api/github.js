export default async function handler(request, response) {
  if (request.method !== 'GET') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  if (!GITHUB_TOKEN) {
    return response.status(500).json({ error: 'GitHub Token is not configured' });
  }

  try {
    const githubResponse = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'anrimarp-portfolio',
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      },
      body: JSON.stringify({
        query: `
          query {
            viewer {
              login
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
            }
          }
        `,
      }),
    });

    if (!githubResponse.ok) {
      console.error('GitHub API HTTP error:', githubResponse.status, githubResponse.statusText);
      return response.status(502).json({
        error: 'GitHub API request failed',
        upstreamStatus: githubResponse.status,
      });
    }

    const data = await githubResponse.json();
    if (data.errors?.length) {
      console.error('GitHub GraphQL errors:', data.errors);
      return response.status(502).json({
        error: 'GitHub GraphQL error',
        details: data.errors.map((e) => e.message),
      });
    }

    response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return response.status(200).json(data);
  } catch (error) {
    console.error('Error fetching GitHub API:', error);
    return response.status(500).json({ error: 'Internal Server Error' });
  }
}
