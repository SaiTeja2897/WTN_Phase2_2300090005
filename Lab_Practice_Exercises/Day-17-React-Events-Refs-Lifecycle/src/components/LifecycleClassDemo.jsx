import { Component } from 'react';

class LifecycleClassDemo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      logs: ['constructor() initialized'],
    };
  }

  componentDidMount() {
    this.addLog('componentDidMount() — component mounted to DOM');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      this.addLog(
        `componentDidUpdate() — count changed from ${prevState.count} to ${this.state.count}`
      );
    }
  }

  componentWillUnmount() {
    console.log('[LifecycleClassDemo] componentWillUnmount() — cleaning up');
  }

  addLog(message) {
    const time = new Date().toLocaleTimeString();
    this.setState((prev) => ({
      logs: [...prev.logs.slice(-5), `[${time}] ${message}`],
    }));
  }

  render() {
    return (
      <div className="lifecycle-card">
        <h3>Class Component Lifecycle</h3>
        <p className="muted">Count: <strong>{this.state.count}</strong></p>
        <button
          type="button"
          onClick={() => this.setState((prev) => ({ count: prev.count + 1 }))}
        >
          Increment Count
        </button>
        <ul className="log-list">
          {this.state.logs.map((log, i) => (
            <li key={i}>{log}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default LifecycleClassDemo;
