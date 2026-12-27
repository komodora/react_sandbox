import { useState } from "react";
import { useForm } from "react-hook-form";

import { RenderCount } from "../../components/RenderCount";

const inputClassName = "w-full rounded border border-gray-300 px-2 py-1";

function StateForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="flex items-center gap-2 font-bold">
        useState で管理 <RenderCount />
      </p>
      <input
        className={inputClassName}
        placeholder="タイトル"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <textarea
        className={inputClassName}
        placeholder="本文"
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
    </div>
  );
}

function HookForm() {
  const { register } = useForm<{ title: string; body: string }>();
  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="flex items-center gap-2 font-bold">
        React Hook Form で管理 <RenderCount />
      </p>
      <input className={inputClassName} placeholder="タイトル" {...register("title")} />
      <textarea className={inputClassName} placeholder="本文" {...register("body")} />
    </div>
  );
}

export function StateVsHookForm() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <StateForm />
      <HookForm />
    </div>
  );
}
