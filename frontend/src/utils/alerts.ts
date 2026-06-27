import Swal from "sweetalert2";

export const showSuccess = (message: string) => {
  return Swal.fire({
    icon: "success",
    title: "Success",
    text: message,
    timer: 1800,
    showConfirmButton: false,
  });
};

export const showError = (message: string) => {
  return Swal.fire({
    icon: "error",
    title: "Oops...",
    text: message,
  });
};

export const showConfirm = async (message: string) => {
  const result = await Swal.fire({
    icon: "warning",
    title: "Are you sure?",
    text: message,
    showCancelButton: true,
    confirmButtonText: "Yes",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#dc2626",
  });

  return result.isConfirmed;
};