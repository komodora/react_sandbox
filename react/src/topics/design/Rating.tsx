import { Star } from "lucide-react";
import { useState } from "react";

type RatingProps = {
  /** 渡すと制御モード：値は親が持ち、変更は onChange で親に知らせる */
  value?: number;
  /** 非制御モードの初期値：値は Rating 自身が持つ */
  defaultValue?: number;
  onChange?: (value: number) => void;
};

export function Rating({ value, defaultValue = 0, onChange }: RatingProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internalValue;

  const select = (next: number) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" aria-label={`${n} 点`} onClick={() => select(n)}>
          <Star
            size={22}
            className={n <= current ? "fill-amber-400 text-amber-400" : "text-gray-300"}
          />
        </button>
      ))}
    </div>
  );
}
