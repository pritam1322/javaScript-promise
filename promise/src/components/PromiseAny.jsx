import React, { useEffect, useState } from 'react';

export default function TopHeadline() {
  const [headline, setHeadline] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const sources = [
      fetch('https://api.currentsapi.services/v1/latest-news?language=cricket')
        .then(res => {
          if (!res.ok) throw new Error('Currents API down');
          return res.json();
        })
        .then(data => data.news[0].title),
      fetch('https://api.mediastack.com/v1/news?access_key=YOUR_API_KEY')
        .then(res => {
          if (!res.ok) throw new Error('Mediastack API down');
          return res.json();
        })
        .then(data => data.data.title)
    ];

    Promise.any(sources)
      .then(title => setHeadline(title))
      .catch(() => setError('All sources failed'));

  }, []);

  if (error) return <div>{error}</div>;
  if (!headline) return <div>Loading headline...</div>;

  return <h2>{headline}</h2>;
}
