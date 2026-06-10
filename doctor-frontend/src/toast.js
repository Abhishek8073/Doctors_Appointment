const TOAST_EVENT = 'doccare:toast';

const emitToast = (type, message) => {
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, {
      detail: {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        type,
        message,
      },
    }),
  );
};

const toast = {
  success: (message) => emitToast('success', message),
  error: (message) => emitToast('error', message),
  info: (message) => emitToast('info', message),
  eventName: TOAST_EVENT,
};

export default toast;
