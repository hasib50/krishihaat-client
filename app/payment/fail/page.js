import BackToBatch from "@/components/BackToBatch";

export default function Fail() {
  return (
    <div className="wrap max-w-lg py-24 text-center">
      <p className="text-5xl">⚠️</p>
      <h1 className="heading my-4">Payment failed</h1>
      <p className="mb-6">The payment did not go through and nothing was charged. Please try again.</p>
      <BackToBatch />
    </div>
  );
}
