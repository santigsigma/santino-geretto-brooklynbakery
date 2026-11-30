import Button from "./Button.jsx";

function StateMessage({ title, message, actionLabel, onAction }) {
    return (
        <div className="state-message">
            <h2>{title}</h2>
            {message && <p>{message}</p>}
            {actionLabel && (
                <Button variant="secondary" onClick={onAction}>
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}

export default StateMessage;
