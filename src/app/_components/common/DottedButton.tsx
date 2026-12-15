type Props = {
  children: React.ReactNode;
};
const DottedButton = ({ children }: Props) => {
  return (
    <span className="inline-block max-w-full rounded-2xl border-2 border-dashed border-black bg-white px-4 py-3 text-sm font-semibold uppercase text-black transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:rounded-md hover:shadow-[4px_4px_0px_black] active:translate-x-[0px] active:translate-y-[0px] active:rounded-2xl active:shadow-none sm:px-6">
      {children}
    </span>
  );
};

export default DottedButton;
