import styles from "./Builder.module.css";

/** Minus, count, plus. Going below one removes the thing being counted. */
export default function Stepper({
  label,
  count,
  canAdd,
  onChange,
}: {
  label: string;
  count: number;
  canAdd: boolean;
  onChange: (count: number) => void;
}) {
  return (
    <div className={styles.stepper}>
      <button
        type="button"
        aria-label={count > 1 ? `One less ${label}` : `Remove ${label}`}
        onClick={() => onChange(count - 1)}
      >
        −
      </button>
      <output aria-label={`${label} quantity`}>{count}</output>
      <button
        type="button"
        aria-label={`One more ${label}`}
        disabled={!canAdd}
        onClick={() => onChange(count + 1)}
      >
        +
      </button>
    </div>
  );
}
