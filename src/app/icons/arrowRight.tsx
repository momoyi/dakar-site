function ArrowRight({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M3.33325 9.99992H16.3095M12.5 14.1666L16.6666 9.99992L12.4999 5.83325"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default ArrowRight;
