export default function SignUpSuccess() {
  return (
    <div className="flex min-h-svh w-full  p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col bg-gray-900 min-h-auto min-w-[300px] items-center rounded-lg p-5">
            <p className="text-2xl p-2">Thank you for signing up!</p>
            <div className="flex items-center p-3">
              <p className="text-md text-muted-foreground">
                You&apos;ve successfully signed up. Please check your email to
                confirm your account before signing in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
