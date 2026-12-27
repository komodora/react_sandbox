import { Star } from "lucide-react";
import { useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";

type RatingProps = {
  /** 渡すと制御モード：値は親が持ち、変更は onChange で親に知らせる */
  value?: number;
  /** 非制御モードの初期値：値は Rating 自身が持つ */
  defaultValue?: number;
  onChange?: (value: number) => void;
};

function Rating({ value, defaultValue = 0, onChange }: RatingProps) {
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

function UpperCaseInput() {
  const [text, setText] = useState("");
  return (
    <input
      className="rounded border border-gray-300 px-2 py-1"
      placeholder="制御：大文字になる"
      value={text}
      onChange={(event) => setText(event.target.value.toUpperCase())}
    />
  );
}

function UncontrolledForm() {
  const [submitted, setSubmitted] = useState("");
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("memo")));
      }}
    >
      <input
        name="memo"
        defaultValue="初期値"
        className="rounded border border-gray-300 px-2 py-1"
        placeholder="非制御"
      />
      <Button type="submit">送信</Button>
      <span className="text-sm text-gray-600">送信した値: {submitted || "なし"}</span>
    </form>
  );
}

export function ControlledSection() {
  const [rating, setRating] = useState(2);

  return (
    <TopicSection
      title="制御と非制御：値を親が持つか、部品自身が持つか"
      description={
        <>
          <p>
            <code>Rating</code> は 2 通りに使える。<code>value</code>{" "}
            を渡すと「制御」になり、値は親が持つ。親から値を変えられるので、リセットボタンが効く。
            <code>defaultValue</code> だけを渡すと「非制御」になり、値は Rating
            自身が持つ。使う側は楽だが、親からは値を変えられない。
          </p>
          <p>
            入力欄も同じ。制御の入力欄は 1 文字ごとに親の state
            を通るので、大文字にするなどの加工ができる。非制御の入力欄は DOM
            が値を持ち、送信するときに FormData で読み出す。
          </p>
        </>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-16 text-sm">制御</span>
          <Rating value={rating} onChange={setRating} />
          <span className="text-sm text-gray-600">親が持つ値: {rating}</span>
          <Button variant="secondary" onClick={() => setRating(0)}>
            親からリセット
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-16 text-sm">非制御</span>
          <Rating defaultValue={2} />
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <UpperCaseInput />
        </div>
        <UncontrolledForm />
      </div>
    </TopicSection>
  );
}
