import Swal from 'sweetalert2';

export function ToastAlerta(mensagem: string, tipo: 'sucesso' | 'erro' | 'info') {
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
        }
    });

    let color = '#020617';

    if (tipo === 'erro') color = '#ef4444';
    if (tipo === 'sucesso') color = '#1e1b4b'; 

    Toast.fire({
        icon: tipo === 'sucesso' ? 'success' : tipo === 'erro' ? 'error' : 'info',
        title: mensagem,
        background: color,
        color: '#ffffff',
    });
}