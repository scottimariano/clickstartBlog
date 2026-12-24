---
author: Mariano Scotti
pubDatetime: 2024-01-17T11:15:00Z
title: Patrones de diseño de software
postSlug: patrones-de-diseno
featured: false
tags:
  - Development
  - Design Patterns
  - Basic
  - Object Oriented Program
description: Una breve introducción a los patrones de diseño en el desarrollo de software.
commentsAvailable: true
---

Su objetivo es ofrecer un catálogo de elementos reutilizables en el diseño de sistemas de software y evitar repetir la búsqueda de soluciones a problemas ya conocidos y resueltos.

![Patrones de diseño de software](../../../assets/images/posts/softwareDeveloper.webp)

## Tabla de contenidos

## Introducción

En este documento vas a encontrar un acercamiento a los patrones de diseño de software, un poco de historia sobre su creación, sus propósitos y los principales patrones de cada categoría.

## Patrones de diseño: ¿qué son?

Según Wikipedia, "los patrones de diseño son técnicas para resolver problemas comunes en el desarrollo de software y otros ámbitos referentes al diseño de interacción o interfaces". En otras palabras, los patrones de diseño son formas de hacer las cosas que otros desarrolladores descubrieron que resultan efectivas para resolver los mismos problemas.

## Un poco de historia

En 1979, el arquitecto C. Alexander propuso en su libro "The Timeless Way of Building" el uso de una serie de patrones para construir edificios de mayor calidad. Describió varios patrones, donde "cada uno describe un problema que ocurre una y otra vez en nuestro entorno, junto con su solución, de forma que podamos usar esa solución un millón de veces sin tener que pensarla nunca más".  
Años después, en 1987 para ser más precisos, Ward Cunningham y Kent Beck, buscando mejorar y acelerar la formación de nuevos programadores, encontraron un gran paralelismo entre el pensamiento de Alexander y la arquitectura de software orientada a objetos. Usando varias de sus ideas, desarrollaron cinco patrones de interacción humano-computadora, que publicaron en un artículo llamado "Using Pattern Languages for OO Programs".  
Aunque ese fue el comienzo, recién a mediados de los '90 los patrones tuvieron éxito en el mundo de la informática, con la publicación del libro "Design Patterns" de la Banda de los Cuatro (Gang of Four), formada por Erich Gamma, Richard Helm, Ralph Johnson y John Vlissides, donde esos 5 patrones iniciales pasaron a ser 23.

## ¿Para qué sirve un patrón de diseño?

Los patrones de diseño de software son como recetas o guías que nos ayudan a resolver problemas comunes al diseñar y desarrollar software. Son soluciones probadas y confiables que otros desarrolladores usaron en situaciones similares.  
Podríamos resumir los objetivos de usar patrones de diseño así, aunque no se limitan a estos:

- Ofrecer un catálogo de elementos reutilizables en el diseño de sistemas.
- Evitar repetir la búsqueda de soluciones a problemas ya conocidos y resueltos.
- Formalizar un vocabulario común entre desarrolladores de software.
- Estandarizar la forma en que se diseña.
- Facilitar el aprendizaje de nuevos desarrolladores.

## Categorías

Hay tres categorías para clasificar los patrones de diseño según su propósito.

- **Patrones creacionales:** ofrecen mecanismos para crear objetos que aumentan la flexibilidad y la reutilización del código existente.
- **Patrones estructurales:** explican cómo ensamblar objetos y clases en estructuras más grandes, manteniendo la flexibilidad y la eficiencia de la estructura.
- **Patrones de comportamiento:** se ocupan de lograr una comunicación efectiva y una buena asignación de responsabilidades entre objetos.

A continuación hay un resumen de todos los patrones de cada categoría. Te recomiendo profundizar en la bibliografía recomendada para conocer más detalles de cada uno.

### Patrones creacionales:

1. **Singleton:**
   Asegura que una clase tenga una sola instancia y ofrece un punto de acceso global a esa instancia. Útil cuando se necesita un único objeto compartido en todo el sistema.

2. **Factory Method:**
   Define una interfaz para crear objetos, pero deja que las subclases decidan qué clase concreta instanciar. Así delega la creación de objetos en las subclases.

3. **Abstract Factory:**
   Ofrece una interfaz para crear familias de objetos relacionados o dependientes sin especificar sus clases concretas. Permite crear objetos relacionados sin acoplar el código a implementaciones concretas.

4. **Builder:**
   Se usa para construir objetos complejos paso a paso. Separa la construcción del objeto de su representación y permite que el mismo proceso de construcción cree distintas representaciones.

5. **Prototype:**
   Permite crear objetos nuevos clonando un prototipo existente en lugar de crearlos desde cero. Evita depender de clases concretas y da una forma flexible de crear objetos.

### Patrones estructurales:

6. **Adapter:**
   Se usa para convertir la interfaz de una clase en otra interfaz que esperan los clientes. Permite que clases incompatibles trabajen juntas envolviendo la interfaz de uno de los objetos.

7. **Bridge:**
   Desacopla una abstracción de su implementación, para que ambas puedan variar de forma independiente. Ofrece una estructura tipo puente entre las clases y sus implementaciones.

8. **Composite:**
   Se usa para componer objetos en estructuras de árbol que representan jerarquías de parte-todo. Permite tratar de la misma forma a los objetos individuales y a las composiciones de objetos.

9. **Decorator:**
   Permite agregar comportamiento adicional a un objeto de forma dinámica. Es una alternativa flexible a la herencia para extender la funcionalidad de un objeto.

10. **Facade:**
    Ofrece una interfaz simplificada para un conjunto de interfaces más complejas de un subsistema. Funciona como una fachada que oculta la complejidad y facilita el uso del subsistema.

11. **Flyweight:**
    Se usa para minimizar el uso de memoria compartiendo de forma eficiente objetos grandes que son comunes en una aplicación. Permite crear muchos objetos livianos que representan instancias de objetos similares.

12. **Proxy:**
    Ofrece un sustituto o representante de otro objeto para controlar el acceso a ese objeto. Funciona como interfaz de acceso al objeto real y puede agregar funcionalidades, como control de permisos o caché.

### Patrones de comportamiento:

13. **Chain of Responsibility:**
    Permite que varios objetos manejen una solicitud por turnos. Cada objeto de la cadena puede manejar la solicitud o pasarla al siguiente objeto de la cadena.

14. **Command:**
    Encapsula una solicitud como un objeto, lo que permite parametrizar clientes con distintas solicitudes, encolar o registrar solicitudes y soportar operaciones de deshacer.

15. **Iterator:**
    Ofrece una forma de acceder a los elementos de una colección de manera secuencial sin exponer su representación interna. Permite recorrer una colección de objetos de forma uniforme sin conocer detalles de implementación.

16. **Mediator:**
    Define un objeto que encapsula cómo interactúa un conjunto de objetos. Promueve el bajo acoplamiento evitando que los objetos se refieran entre sí explícitamente, y permite que se comuniquen a través de un objeto mediador.

17. **Memento:**
    Captura y guarda el estado interno de un objeto sin violar el encapsulamiento, para que el objeto pueda volver a ese estado más adelante. Permite guardar y restaurar instantáneas del estado de un objeto.

18. **Observer:**
    Establece una relación de uno a muchos entre objetos, de modo que cuando cambia el estado de un objeto, todos los objetos que dependen de él son notificados y se actualizan automáticamente.

19. **State:**
    Permite que un objeto cambie su comportamiento cuando cambia su estado interno. Define una familia de clases que representan distintos estados y facilita la transición entre ellos.

20. **Strategy:**
    Define una familia de algoritmos, encapsula cada uno y los hace intercambiables. Permite que el algoritmo varíe de forma independiente de los clientes que lo usan.

21. **Template Method:**
    Define el esqueleto de un algoritmo en una clase base y permite que las subclases implementen ciertos pasos del algoritmo. Controla el flujo general del algoritmo y deja que las subclases implementen los detalles.

22. **Visitor:**
    Permite agregar operaciones o comportamientos a una estructura de objetos existente sin modificar esa estructura. Define una nueva operación (el visitante) que recorre los objetos individuales de una estructura y realiza una acción según el tipo de objeto visitado.

## Bibliografía y links recomendados:

- [Refactoring Guru - Patrones de diseño](https://refactoring.guru/es/design-patterns)
- [Wikipedia - Patrón de diseño](https://es.wikipedia.org/wiki/Patr%C3%B3n_de_dise%C3%B1o)
- "Head First Design Patterns", de Eric Freeman y Kathy Sierra
