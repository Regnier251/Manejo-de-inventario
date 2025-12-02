"use client"

import Link from "next/link";
import Image from "next/image";
// import { useState, useEffect } from "react";
// import { Header } from '@/components/navigation/Header';

const DataModulosConfiguracion =[
  {
    title:"Productos",
    subtitle:"Registra tus productos",
    icono:"https://i.ibb.co/85zJ6yG/caja-del-paquete.png",
    link:"/configurar/productos",
    state: true,
  },
  {
    title:"Personal",
    subtitle:"Ten el control de tu personal",
    icono:"https://i.ibb.co/5vgZ0fX/hombre.png",
    link:"/configurar/usuarios",
    state: true,
  },
  {
    title:"Tu empresa",
    subtitle:"Configura tus opciones básicas",
    icono:"https://i.ibb.co/x7mHPgm/administracion-de-empresas.png",
    link:"/configurar/empresa",
    state: true,
  },
  {
    title:"Categoria de productos",
    subtitle:"Asigna categorias a tus productos",
    icono:"https://i.ibb.co/VYbMRLZ/categoria.png",
    link:"/configurar/categorias",
    state: true,
  },
  {
    title:"Marca de productos",
    subtitle:"Gestiona tus marcas",
    icono:"https://i.ibb.co/1qsbCRb/piensa-fuera-de-la-caja.png",
    link:"/configurar/marca",
    state: true,
  },

]

export default function SettingPage() {
  return (
    <div
      className="relative flex items-center justify-center min-h-screen overflow-y-auto overflow-x-hidden bg-cover bg-center bg-no-repeat bg-(--bg-total)"
      style={{
        // backgroundImage: "url('/fondocuadros.svg')",
        backgroundColor: "var(--bg-total, #f3f4f6)",
      }}
    >
      <div className="absolute inset-0 bg-linear-to-br from-blue-50/20 to-gray-100/20" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Configuración del Sistema
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Administra todas las configuraciones de tu plataforma desde un solo lugar
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
          {DataModulosConfiguracion.map((item, index) => {
            const CardContent = (
              <div className="relative group h-full">
                {/* Efecto de borde brillante en hover */}
                <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-xl blur opacity-0 group-hover:opacity-70 transition duration-500" />
                
                {/* Efecto de gradiente que sigue el ratón (simulado con hover) */}
                <div className="absolute inset-0 rounded-xl bg-linear-to-br from-transparent via-transparent to-transparent group-hover:via-blue-50/50 group-hover:to-blue-100/30 transition-all duration-500 opacity-0 group-hover:opacity-100" />
                
                <div className="relative bg-white/90 backdrop-blur-sm rounded-xl p-6 h-full border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex flex-col items-center h-full">
                    {/* Contenedor de imagen */}
                    <div className="relative w-20 h-20 mb-6">
                      <div className="absolute inset-0 bg-linear-to-br from-blue-100 to-blue-50 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300" />
                      <div className="relative flex items-center justify-center w-full h-full">
                        <Image
                          src={item.icono}
                          alt={item.title}
                          width={48}
                          height={48}
                          className="transition-all duration-300 group-hover:scale-110 grayscale group-hover:grayscale-0"
                          unoptimized
                        />
                      </div>
                    </div>

                    {/* Contenido de texto */}
                    <div className="flex-1 text-center">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );

            return item.state ? (
              <Link
                href={item.link}
                key={index}
                className="block"
                prefetch={false}
              >
                {CardContent}
              </Link>
            ) : (
              <div
                key={index}
                className="block cursor-not-allowed"
                title="Módulo no disponible"
              >
                <div className="opacity-60">
                  {CardContent}
                  <div className="absolute inset-0 bg-gray-100/50 rounded-xl backdrop-blur-[1px]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}