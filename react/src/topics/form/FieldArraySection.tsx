import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { type Control, useFieldArray, useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./FieldArraySection.tsx?raw";
import { FieldError } from "./FieldError";

const orderSchema = z.object({
  items: z
    .array(
      z.object({
        name: z.string().min(1, "商品名を入力する"),
        quantity: z.number("数字で入力する").int().min(1, "1 以上にする"),
      }),
    )
    .min(1, "商品を 1 つ以上追加する"),
});

type OrderValues = z.infer<typeof orderSchema>;

function TotalQuantity({ control }: { control: Control<OrderValues> }) {
  // useWatch は、監視している値が変わったときにこのコンポーネントだけを再描画する
  const items = useWatch({ control, name: "items" });
  const total = items.reduce(
    (sum, item) => sum + (Number.isNaN(item.quantity) ? 0 : item.quantity),
    0,
  );
  return <p className="text-sm">合計の個数: {total}</p>;
}

export function FieldArraySection() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<OrderValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: { items: [{ name: "りんご", quantity: 1 }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  return (
    <TopicSection
      source={{ fileName: "FieldArraySection.tsx", code: sourceCode }}
      title="useFieldArray と useWatch：行を増減できるフォーム"
      description={
        <>
          <p>
            <code>useFieldArray</code> は、配列の欄の追加と削除を扱う。各行の <code>key</code>{" "}
            には、インデックスではなく <code>field.id</code>{" "}
            を使う。途中の行を消しても、入力中の値が別の行にずれない。
          </p>
          <p>
            合計の個数は <code>useWatch</code>{" "}
            で個数の欄を監視して計算している。監視しているコンポーネントだけが再描画されるので、フォーム全体は再描画されない。
          </p>
        </>
      }
    >
      <form onSubmit={handleSubmit(() => {})} className="space-y-2" noValidate>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-start gap-2">
            <div>
              <input
                {...register(`items.${index}.name`)}
                className="rounded border border-gray-300 px-2 py-1"
                placeholder="商品名"
              />
              <FieldError message={errors.items?.[index]?.name?.message} />
            </div>
            <div>
              <input
                {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                type="number"
                className="w-20 rounded border border-gray-300 px-2 py-1"
              />
              <FieldError message={errors.items?.[index]?.quantity?.message} />
            </div>
            <Button variant="secondary" aria-label="この行を削除" onClick={() => remove(index)}>
              <Trash2 size={16} />
            </Button>
          </div>
        ))}
        <FieldError message={errors.items?.root?.message ?? errors.items?.message} />
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => append({ name: "", quantity: 1 })}>
            <span className="flex items-center gap-1">
              <Plus size={16} />
              行を追加
            </span>
          </Button>
          <Button type="submit">注文</Button>
          {isSubmitSuccessful && <span className="text-sm text-green-700">注文した</span>}
        </div>
        <TotalQuantity control={control} />
      </form>
    </TopicSection>
  );
}
