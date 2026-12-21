export default function LocaleLoading() {
  return (
    <div className="min-h-[60vh] bg-[#F8F4ED]" aria-busy="true" aria-live="polite">
      <div className="fixed inset-x-0 top-0 z-[70] h-[3px] overflow-hidden bg-transparent">
        <div className="h-full w-1/2 animate-pulse bg-[#F5660A]" />
      </div>
    </div>
  );
}
