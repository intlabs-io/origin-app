import { toast } from 'react-toastify';

interface ResponseJson {
  message?: string | string[];
}

export default function toastErrorMessage(
  responseJson: ResponseJson,
  defaultMessage: string = 'An error occurred',
) {
  toast.error(
    Array.isArray(responseJson?.message)
      ? responseJson.message[0]
      : responseJson?.message || defaultMessage,
  );
}
