import type { ComponentPropsWithoutRef, ReactNode } from "react";
export function Surface({children, material="mineral", className="", ...rest}: ComponentPropsWithoutRef<"section"> & {material?:"mineral"|"crystal"}) { return <section {...rest} className={`${material==="crystal"?"koa-crystal koa-context-panel":"koa-mineral"} ${className}`}>{children}</section>; }
export function Action({variant="primary",className="",...rest}:ComponentPropsWithoutRef<"button"> & {variant?:"primary"|"secondary"|"ghost"}) {return <button type="button" {...rest} className={`koa-button ${variant==="primary"?"koa-primary":variant==="ghost"?"koa-ghost":""} ${className}`}/>;}
export function ReferenceCard({children,className="",...rest}:ComponentPropsWithoutRef<"article">){return <article {...rest} className={`koa-reference-card ${className}`}>{children}</article>;}
export function Shell({children}:{children:ReactNode}){return <div className="koa-ui">{children}</div>;}
