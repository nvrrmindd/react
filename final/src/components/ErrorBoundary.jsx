import { Component } from 'react'
import OfflinePage from '../pages/OfflinePage'

/**
 * Catches render errors and failed lazy-page downloads.
 * If a page chunk can't be loaded because there is no internet -> dedicated offline page.
 */
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    if (!navigator.onLine) return <OfflinePage />
    return (
      <div className="status error" role="alert">
        <p>Something went wrong: {this.state.error.message}</p>
        <button className="btn" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    )
  }
}
