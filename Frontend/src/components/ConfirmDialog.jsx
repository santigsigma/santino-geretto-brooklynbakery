import { useEffect, useRef } from "react";
import Button from "./Button.jsx";

function ConfirmDialog({
    open,
    title,
    message,
    confirmLabel = "Confirmar",
    cancelLabel = "Cancelar",
    loading = false,
    onConfirm,
    onCancel
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <dialog ref={dialogRef} className="dialog" aria-labelledby="dialog-title" onCancel={onCancel}>
            <h2 id="dialog-title">{title}</h2>
            <p>{message}</p>
            <div className="dialog__actions">
                <Button variant="secondary" onClick={onCancel} disabled={loading}>
                    {cancelLabel}
                </Button>
                <Button variant="danger" onClick={onConfirm} loading={loading}>
                    {confirmLabel}
                </Button>
            </div>
        </dialog>
    );
}

export default ConfirmDialog;
