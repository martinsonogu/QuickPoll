import { useEffect, useState } from 'react';

const API = '';

export default function App() {
  const [polls, setPolls] = useState([]);
  const [title, setTitle] = useState('');
  const [options, setOptions] = useState('');

  async function fetchPolls() {
    const res = await fetch(`${API}/polls`);
    const data = await res.json();
    setPolls(data);
  }

  async function createPoll() {
    await fetch(`${API}/polls`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title,
        options: options.split('\n').filter(Boolean)
      })
    });

    setTitle('');
    setOptions('');
    fetchPolls();
  }

  async function vote(optionId) {
    await fetch(`${API}/vote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ optionId })
    });

    fetchPolls();
  }

  async function closePoll(id) {
    await fetch(`${API}/polls/${id}/close`, {
      method: 'POST'
    });

    fetchPolls();
  }

  useEffect(() => {
    fetchPolls();

    const interval = setInterval(fetchPolls, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>QuickPoll</h1>

      <div className="card">
        <h2>Create Poll</h2>

        <input
          placeholder="Poll title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="One option per line"
          value={options}
          onChange={(e) => setOptions(e.target.value)}
        />

        <button onClick={createPoll}>Create Poll</button>
      </div>

      {polls.map((poll) => (
        <div className="poll" key={poll.id}>
          <h3>{poll.title}</h3>

          {poll.options.map((option) => (
            <div key={option.id} className="option">
              <button
                disabled={poll.is_closed}
                onClick={() => vote(option.id)}
              >
                Vote
              </button>

              <span>
                {option.text} - {option.votes} votes
              </span>
            </div>
          ))}

          {!poll.is_closed ? (
            <button onClick={() => closePoll(poll.id)}>
              Close Poll
            </button>
          ) : (
            <p>Poll Closed</p>
          )}
        </div>
      ))}
    </div>
  );
}