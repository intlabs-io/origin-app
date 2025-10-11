export default function Header() {
  return (
    <header>
      <div className="flex gap-x-4 items-center justify-between">
        <div className="flex gap-x-2">
          <h1 className="text-xl font-bold text-neutral-900">
            Sensitive Analysis
          </h1>
          <p className="text-lg text-neutral-700">
            Generate rules based on the policy(s) selected below
          </p>
        </div>
      </div>
      <hr className="border mt-4" />
    </header>
  );
}
