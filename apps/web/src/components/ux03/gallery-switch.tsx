'use client';
import {useState} from 'react';
import {ComponentGallery} from './ui';
export function ComponentGallerySwitch(){const [open,setOpen]=useState(false);return <section className="ux03-gallery-switch"><button type="button" aria-expanded={open} aria-controls="ux03-component-gallery" onClick={()=>setOpen(v=>!v)}>Mở thư viện component review</button>{open&&<div id="ux03-component-gallery"><ComponentGallery/></div>}</section>}
