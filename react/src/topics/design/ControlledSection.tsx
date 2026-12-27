import { useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { UncontrolledForm, UpperCaseInput } from "./ControlledInputs";
import { Rating } from "./Rating";
import sourceCode from "./Rating.tsx?raw";

export function ControlledSection() {
  const [rating, setRating] = useState(2);

  return (
    <TopicSection
      source={{ fileName: "Rating.tsx", code: sourceCode }}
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
