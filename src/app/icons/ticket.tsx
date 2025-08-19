function Ticket({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M1.66675 7.91665V4.99998C1.66675 4.0795 2.41294 3.33331 3.33341 3.33331H16.6667C17.5872 3.33331 18.3334 4.0795 18.3334 4.99998V7.91665C17.1828 7.91665 16.2501 8.8494 16.2501 9.99998C16.2501 11.1506 17.1828 12.0833 18.3334 12.0833V15C18.3334 15.9205 17.5872 16.6666 16.6667 16.6666H3.33341C2.41294 16.6666 1.66675 15.9205 1.66675 15V12.0833C2.81734 12.0833 3.75008 11.1506 3.75008 9.99998C3.75008 8.8494 2.81734 7.91665 1.66675 7.91665Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 3.33331V16.6666"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Ticket;
