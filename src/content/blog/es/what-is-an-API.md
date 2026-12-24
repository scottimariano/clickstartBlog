---
author: Mariano Scotti
pubDatetime: 2024-01-05T14:09:00Z
title: ¿Qué es una API?
postSlug: que-es-una-api
featured: false
tags:
  - Development
  - API
  - Basic
  - Back-end
description: Muchas veces escuchamos el término API, pero ¿sabemos realmente qué significa?
commentsAvailable: true
---

Muchas veces escuchamos el término API, pero ¿sabemos realmente qué significa?

![Qué son las APIs](../../../assets/images/posts/api_picture.jpeg)

## Tabla de contenidos

## ¿Qué es una **API**?

API significa Application Programming Interface (interfaz de programación de aplicaciones), algo que ya podemos deducir de su nombre. Pero para ser más precisos: "las APIs son mecanismos que permiten que dos componentes de software se comuniquen entre sí usando un conjunto de definiciones y protocolos".

Las APIs funcionan compartiendo datos entre aplicaciones, sistemas y dispositivos. Esto ocurre mediante un ciclo de solicitud y respuesta. Un usuario inicia una solicitud de datos al interactuar con una aplicación. La solicitud se envía a la API, que obtiene los datos y se los devuelve al usuario.

Para entender mejor este proceso, puede servir pensar las APIs como un restaurante. En esta metáfora, el cliente es como el usuario, que le dice al mozo lo que quiere. El mozo es como la API: recibe el pedido del cliente y lo traduce en instrucciones fáciles de seguir para la cocina, a veces usando códigos o abreviaturas que el personal de cocina reconoce. La cocina es como el servidor de la API, porque prepara el pedido según lo que pidió el cliente y se lo entrega al mozo, que después se lo lleva al cliente.

## Tipos de APIs

Hay muchos tipos de APIs y muchas formas de clasificarlas. Por ejemplo, se pueden clasificar según quién tiene acceso a ellas. Esta clasificación incluye:

- **APIs privadas:** las APIs privadas, también llamadas APIs internas, se usan para conectar distintos componentes de software dentro de una misma organización, y no están disponibles para terceros. Por ejemplo, una red social puede tener una API privada que maneja el inicio de sesión, otra que maneja el feed y otra más que facilita la comunicación entre usuarios. Algunas aplicaciones pueden tener decenas o incluso cientos de APIs privadas.
- **APIs públicas:** las APIs públicas dan acceso público a los datos, funcionalidades o servicios de una organización, que desarrolladores externos pueden integrar en sus propias aplicaciones. Algunas son gratuitas y otras se ofrecen como productos pagos. Por ejemplo, un e-commerce puede incorporar una API pública de pagos, como Stripe, para procesar pagos sin tener que construir esa funcionalidad desde cero.
- **APIs de partners:** las APIs de partners permiten que dos o más empresas compartan datos o funcionalidades para colaborar en un proyecto. No están disponibles para el público general, por eso usan mecanismos de autenticación para asegurar que solo las usen los partners autorizados.

También se pueden clasificar según su estilo de arquitectura, y hay muchos. Los más usados son:

- **REST:** REST es la arquitectura de API más popular para transferir datos por internet. En un contexto RESTful, los recursos se acceden mediante endpoints, y las operaciones sobre esos recursos se hacen con métodos HTTP estándar como GET, POST, PUT y DELETE.
- **SOAP:** SOAP, siglas de Simple Object Access Protocol, usa XML para transferir mensajes muy estructurados entre un cliente y un servidor. Se usa mucho en entornos empresariales o sistemas legacy y, aunque incluye funciones de seguridad avanzadas, puede ser más lento que otras arquitecturas.
- **GraphQL:** GraphQL es un lenguaje de consultas open source que permite a los clientes interactuar con un único endpoint para obtener exactamente los datos que necesitan, sin encadenar varias solicitudes. Esto reduce la cantidad de idas y vueltas entre cliente y servidor, algo útil para aplicaciones que corren sobre conexiones lentas o inestables.
- **Webhooks:** los webhooks se usan para implementar arquitecturas orientadas a eventos, en las que las solicitudes se envían automáticamente cuando ocurre un evento. Por ejemplo, cuando pasa algo en una aplicación, como que se realiza un pago, la aplicación puede enviar una solicitud HTTP a una URL de webhook configurada de antemano, con los datos del evento en el payload. El sistema que recibe el webhook puede entonces procesar el evento y actuar en consecuencia.
- **gRPC:** RPC significa Remote Procedure Call (llamada a procedimiento remoto), y las APIs gRPC fueron creadas por Google. En una arquitectura gRPC, un cliente puede llamar a un servidor como si fuera un objeto local, lo que facilita la comunicación entre aplicaciones y sistemas distribuidos.

![Protocolos de APIs](../../../assets/images/posts/api_protocols.png)

## Casos de uso de las APIs

Las APIs son muy versátiles y sirven para una gran variedad de casos de uso, por ejemplo:

- Integrar sistemas internos y externos
  Uno de los motivos más comunes para usar APIs es integrar un sistema con otro. Por ejemplo, podés usar una API para integrar tu sistema de gestión de clientes (CRM) con tu sistema de automatización de marketing, y así enviar automáticamente un email de marketing cuando un vendedor carga un nuevo cliente potencial en el CRM.

- Agregar o mejorar funcionalidades
  Las APIs te permiten sumar funcionalidades a tu aplicación y mejorar la experiencia de tus clientes. Por ejemplo, si estás trabajando en una app de delivery, podés incorporar una API de mapas de terceros para que los usuarios sigan su pedido mientras está en camino.

- Conectar dispositivos IoT
  Las APIs son fundamentales en el ecosistema de Internet de las Cosas (IoT), que incluye dispositivos como relojes inteligentes, pulseras de actividad, timbres y electrodomésticos. Sin APIs, estos dispositivos no podrían conectarse a la nube ni entre sí, y no servirían para nada.

- Crear sistemas más escalables
  Las APIs se usan para implementar arquitecturas de microservicios, en las que las aplicaciones se construyen como un conjunto de servicios chicos que se comunican entre sí mediante APIs privadas. Los microservicios se gestionan, despliegan y aprovisionan de forma independiente, lo que permite a los equipos escalar sus sistemas de forma confiable y a un costo razonable.

- Reducir costos
  Las APIs ayudan a las organizaciones a reducir costos operativos automatizando tareas que llevan mucho tiempo, como enviar emails, generar reportes y compartir datos entre sistemas. También pueden reducir los costos de desarrollo, porque permiten reutilizar funcionalidades existentes en lugar de reinventar la rueda.

- Mejorar la seguridad y el gobierno de la organización
  Las APIs sostienen muchos flujos de trabajo esenciales para la seguridad de una organización. Por ejemplo, el inicio de sesión único (SSO), que permite usar un mismo usuario y contraseña en varios sistemas, es posible gracias a las APIs. También se usan para aplicar y automatizar reglas y políticas corporativas, como exigir que los gastos se aprueben antes de reintegrárselos a los empleados.
