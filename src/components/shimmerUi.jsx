import { react } from "react";

export default function ShimmerUi() {
  return Array(20)
    .fill(1)
    .map(() => (
      <div className="bg-gray-100 rounded-lg p-4 shadow-sm animate-pulse h-50 rounded ">
        <h2 className="animate-pulse bg-gray-300 h-30 w-full"></h2>
        <p className="text-sm text-gray-600 mt-2 line-clamp-3 animate-pulse h-10 w-full bg-gray-300 animate-ping"></p>
      </div>
    ));
}
