# 🎁 Amigo Secreto - Aplicación Web

Una aplicación web interactiva que permite a los usuarios crear listas de amigos y realizar sorteos aleatorios para determinar quién será el "amigo secreto". Perfecta para organizar intercambios de regalos, eventos sociales o simplemente para divertirse con amigos.

![Pantalla de Inicio](screenshots/01-inicio.png)
*Interfaz principal de la aplicación - Pantalla de inicio*

## ✨ Características Principales

### 🎯 Funcionalidades Implementadas

- **📝 Agregar Nombres**: Campo de texto intuitivo para ingresar nombres de amigos
- **✅ Validación de Entrada**: Verificación automática para evitar campos vacíos
- **👥 Lista Visual**: Muestra en tiempo real todos los nombres agregados
- **🎲 Sorteo Aleatorio**: Selección completamente aleatoria del amigo secreto
- **⌨️ Soporte para Enter**: Agregar nombres presionando la tecla Enter
- **🎨 Interfaz Moderna**: Diseño atractivo y responsive

### 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con variables CSS y diseño responsive
- **JavaScript Vanilla**: Lógica pura sin dependencias externas
- **Google Fonts**: Tipografías Inter y Merriweather

## 🚀 Cómo Usar la Aplicación

### 1. Agregar Amigos
1. Abre la aplicación en tu navegador
2. Escribe el nombre de un amigo en el campo de texto
3. Haz clic en el botón "Añadir" o presiona Enter
4. El nombre aparecerá automáticamente en la lista

![Agregando Amigos](screenshots/02-con-amigos.png)
*Interfaz con nombres agregados a la lista*

### 2. Realizar el Sorteo
1. Una vez que hayas agregado varios amigos a la lista
2. Haz clic en el botón "Sortear amigo" 
3. ¡El amigo secreto será seleccionado aleatoriamente!

![Resultado del Sorteo](screenshots/03-resultado.png)
*Resultado del sorteo mostrando el amigo secreto seleccionado*

### 3. Validaciones
- Si intentas agregar un nombre vacío, verás una alerta
- Si intentas sortear sin amigos en la lista, recibirás una notificación

## 📁 Estructura del Proyecto

```
Challenge-AmigoSecreto/
├── index.html          # Página principal
├── style.css           # Estilos y diseño
├── app.js              # Lógica de la aplicación
├── assets/             # Recursos gráficos
│   ├── amigo-secreto.png
│   └── play_circle_outline.png
├── screenshots/        # Capturas de pantalla del README
│   ├── 01-inicio.png
│   ├── 02-con-amigos.png
│   └── 03-resultado.png
└── README.md           # Documentación
```

## 🔧 Funciones JavaScript

### `agregarAmigo()`
- Captura el valor del campo de entrada
- Valida que no esté vacío
- Añade el nombre al array de amigos
- Limpia el campo de texto
- Actualiza la lista visual

### `actualizarListaAmigos()`
- Obtiene el elemento de la lista HTML
- Limpia la lista existente
- Recorre el array de amigos
- Crea elementos `<li>` para cada nombre

### `sortearAmigo()`
- Valida que haya amigos en la lista
- Genera un índice aleatorio
- Selecciona el amigo sorteado
- Muestra el resultado en pantalla

## 🎨 Diseño y UX

- **Paleta de Colores**: Azul primario (#4B69FD) con acentos naranjas
- **Tipografías**: Inter para textos y Merriweather para títulos
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Accesibilidad**: Incluye atributos ARIA y navegación por teclado

## 📱 Compatibilidad

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Navegadores móviles

## 📸 Capturas de Pantalla

### Pantalla de Inicio
![Pantalla de Inicio](screenshots/01-inicio.png)
*Interfaz principal de la aplicación con el diseño moderno y atractivo*

### Agregando Amigos
![Agregando Amigos](screenshots/02-con-amigos.png)
*Proceso de agregar nombres a la lista de participantes*

### Resultado del Sorteo
![Resultado del Sorteo](screenshots/03-resultado.png)
*Momentos emocionantes cuando se revela el amigo secreto*

## 🚀 Instalación y Uso

1. **Clona o descarga** el proyecto
2. **Abre** el archivo `index.html` en tu navegador
3. **¡Listo!** Ya puedes empezar a usar la aplicación

No se requieren dependencias adicionales ni configuración especial.

## 🤝 Contribuciones

Este proyecto fue desarrollado como parte de un desafío de programación. Las contribuciones son bienvenidas para mejorar la funcionalidad, diseño o documentación.

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---