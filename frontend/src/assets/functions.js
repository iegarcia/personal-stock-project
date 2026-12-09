import Swal from "sweetalert2";

export const formatDate = (options, date) => {
  const formattedDate = new Date(date);

  return new Intl.DateTimeFormat("es-AR", options).format(formattedDate);
};

export const throwMessage = (text, icon) => {
  Swal.fire({
    title: text,
    icon: icon,
  });
};
