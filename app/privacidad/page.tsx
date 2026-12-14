import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de privacidad", alternates: { canonical: "/privacidad" } };

export default function Privacidad() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14 text-gray-700">
      <h1 className="text-3xl font-bold text-[#1e3a5f]">Política de privacidad</h1>
      <p className="mt-1 text-sm text-gray-500">Última actualización: 14 de diciembre de 2026</p>
      <h2 className="mt-8 text-xl font-bold text-[#1e3a5f]">Quiénes somos</h2>
      <p className="mt-2 leading-relaxed">Este blog es de Reparaciones Simples del Hogar, de San Luis, Argentina.</p>
      <h2 className="mt-8 text-xl font-bold text-[#1e3a5f]">Visitas a las notas</h2>
      <p className="mt-2 leading-relaxed">Anotamos qué nota se abrió y el país, provincia y ciudad aproximados. No guardamos tu IP ni datos que te identifiquen.</p>
      <h2 className="mt-8 text-xl font-bold text-[#1e3a5f]">Estadísticas y cookies</h2>
      <p className="mt-2 leading-relaxed">Usamos Microsoft Clarity, que usa cookies, para ver cómo se usa el sitio (páginas visitadas, toques y desplazamiento) y mejorarlo. Lo que escribís en los formularios queda oculto.</p>
      <h2 className="mt-8 text-xl font-bold text-[#1e3a5f]">Publicidad</h2>
      <p className="mt-2 leading-relaxed">El blog usa Google AdSense, que puede usar cookies para mostrar anuncios según tus visitas a este y otros sitios. Podés desactivarlas desde tu navegador o desde la configuración de anuncios de Google.</p>
      <h2 className="mt-8 text-xl font-bold text-[#1e3a5f]">Tus derechos</h2>
      <p className="mt-2 leading-relaxed">No vendemos tus datos. Podés pedir ver, corregir o borrar tus datos personales cuando quieras, como lo establece la Ley 25.326 de Protección de Datos Personales.</p>
      <p className="mt-2 leading-relaxed">
        Más información: <a className="underline" href="https://privacy.microsoft.com/es-es/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft</a>.
      </p>
      <h2 className="mt-8 text-xl font-bold text-[#1e3a5f]">Contacto</h2>
      <p className="mt-2 leading-relaxed">
        Escribinos desde la <a className="underline" href="https://www.reparacionessimplesdelhogar.com.ar/contacto">página de contacto</a>.
      </p>
    </div>
  );
}
