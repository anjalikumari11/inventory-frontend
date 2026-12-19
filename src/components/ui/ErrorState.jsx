function ErrorState({ title = 'Something went wrong', onRetry }) { return <div className="glass-card grid min-h-64 place-items-center p-6 text-center"><div><h2>{title}</h2>{onRetry && <button type="button" onClick={onRetry}>Try again</button>}</div></div> }
export default ErrorState
