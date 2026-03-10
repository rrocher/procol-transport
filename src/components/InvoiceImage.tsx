import { cn } from "@/lib/utils";

interface InvoiceImageProps {
  wrapperClassName?: string;
  imgClassName?: string;
}

/**
 * Invoice image with an overlay that hides the TPS and TVQ numbers
 * (N° T.P.S. / N° T.V.Q.) on the document.
 */
export const InvoiceImage = ({ wrapperClassName, imgClassName }: InvoiceImageProps) => {
  return (
    <div className={cn("relative w-full h-full min-h-0", wrapperClassName)}>
      <img
        src="/inoice_img.png"
        alt=""
        className={cn("absolute inset-0 w-full h-full object-cover", imgClassName)}
      />
      {/* Overlay to hide TPS/TVQ numbers (percentage-based so it scales with the image) */}
      <div
        className="absolute bg-black/90 pointer-events-none"
        style={{
          top: "26%",
          left: "6%",
          width: "42%",
          height: "5%",
        }}
        aria-hidden
      />
    </div>
  );
};
