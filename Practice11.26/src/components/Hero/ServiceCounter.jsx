import { Link } from "react-router-dom";

function ServiceCounter({ count }) {
  return (
    <Link
      to="/catalog"
      className="absolute 
            -bottom-4 
            left-5 
            rounded-xl 
            border border-line 
            bg-surface 
            px-4 py-3 
            shadow-sm
            transition
            hover:bg-surface-2"
    >
      <p className="text-xs text-muted">Услуг в каталоге</p>

      <span
        className="mt-1 
                block 
                text-xl 
                font-medium 
                text-ink"
      >
        {count ?? "—"}
      </span>
    </Link>
  );
}

export default ServiceCounter;
