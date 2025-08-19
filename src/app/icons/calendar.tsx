function Calendar({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M7.99692 9.33325H8.00292M7.99692 11.9999H8.00292M10.6606 9.33325H10.6666M5.33325 9.33325H5.33923M5.33325 11.9999H5.33923"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 1.33325V3.99992M5 1.33325V3.99992"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.6667 2.66675H3.33333C2.59695 2.66675 2 3.2637 2 4.00008V13.3334C2 14.0698 2.59695 14.6667 3.33333 14.6667H12.6667C13.4031 14.6667 14 14.0698 14 13.3334V4.00008C14 3.2637 13.4031 2.66675 12.6667 2.66675Z"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 6.66675H14"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Calendar;
