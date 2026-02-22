import * as React from "react";

export function Card(props: any) {
  return <div {...props} className={"border rounded-2xl p-4 " + (props.className || "")} />;
}
export function CardHeader(props: any) {
  return <div {...props} className={"mb-2 " + (props.className || "")} />;
}
export function CardTitle(props: any) {
  return <h2 {...props} className={"font-semibold text-lg " + (props.className || "")} />;
}
export function CardContent(props: any) {
  return <div {...props} className={props.className || ""} />;
}
