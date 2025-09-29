export default function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Unauthorized</h1>
      <p className="text-lg">
        We&apos;re sorry, you are not authorized to access this page.
      </p>
      <p className="mt-4 text-sm text-center max-w-200">
        {' '}
        If you were expecting to be able to access this page, please check to
        make sure you are currently signed into the correct organization, as
        permissions and roles can change between organizations.
      </p>
    </div>
  );
}
