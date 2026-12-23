// Generated file: do not edit by hand.
export const D = {
  "idioma": "en",
  "api": "https://app.centralwap.com/api/v1",
  "marca": {
    "nombre": "Centralwap",
    "descripcion": "Customer support in one place: web chat, WhatsApp and more channels, with Cami, the AI assistant that answers first.",
    "llave": "Centralwap API key",
    "llave_ayuda": "In Centralwap: Settings › Connect your systems › API keys. Create one and choose “For Zapier, Make or n8n”."
  },
  "grupos": [
    {
      "clave": "conversaciones",
      "cosa": "Conversation",
      "nombre": "Watch Conversations",
      "eventos": [
        {
          "evento": "conversacion.creada",
          "nombre": "New Conversation",
          "cuando": "a conversation starts"
        },
        {
          "evento": "conversacion.cerrada",
          "nombre": "Conversation Closed",
          "cuando": "a conversation is closed"
        },
        {
          "evento": "conversacion.reabierta",
          "nombre": "Conversation Reopened",
          "cuando": "a conversation reopens"
        },
        {
          "evento": "conversacion.asignada",
          "nombre": "Conversation Assigned",
          "cuando": "a conversation is assigned to a person or a team"
        },
        {
          "evento": "conversacion.derivada",
          "nombre": "Conversation Handed Off",
          "cuando": "Cami hands a conversation to the team"
        },
        {
          "evento": "conversacion.plazo_vencido",
          "nombre": "Reply Deadline Missed",
          "cuando": "the reply deadline of a conversation passes"
        }
      ]
    },
    {
      "clave": "mensajes",
      "cosa": "Message",
      "nombre": "Watch Messages",
      "eventos": [
        {
          "evento": "mensaje.recibido",
          "nombre": "New Customer Message",
          "cuando": "a customer writes"
        },
        {
          "evento": "mensaje.enviado",
          "nombre": "Reply Sent",
          "cuando": "the team or Cami replies to a customer"
        }
      ]
    },
    {
      "clave": "clientes",
      "cosa": "Customer",
      "nombre": "Watch Customers",
      "eventos": [
        {
          "evento": "contacto.creado",
          "nombre": "New Customer",
          "cuando": "there is a new customer"
        },
        {
          "evento": "contacto.datos",
          "nombre": "Customer Details Saved",
          "cuando": "Cami saves details about a customer"
        },
        {
          "evento": "contacto.etiqueta",
          "nombre": "Customer Tagged",
          "cuando": "a customer gets a tag"
        }
      ]
    },
    {
      "clave": "tickets",
      "cosa": "Ticket",
      "nombre": "Watch Tickets",
      "eventos": [
        {
          "evento": "ticket.creado",
          "nombre": "New Ticket",
          "cuando": "a ticket is created"
        },
        {
          "evento": "ticket.estado",
          "nombre": "Ticket Status Changed",
          "cuando": "a ticket changes status"
        },
        {
          "evento": "ticket.plazo_vencido",
          "nombre": "Ticket Deadline Missed",
          "cuando": "the deadline of a ticket passes"
        }
      ]
    },
    {
      "clave": "ventas",
      "cosa": "Sale",
      "nombre": "Watch Sales",
      "eventos": [
        {
          "evento": "venta.creada",
          "nombre": "New Sale",
          "cuando": "a sale is created"
        },
        {
          "evento": "venta.etapa",
          "nombre": "Sale Stage Changed",
          "cuando": "a sale moves to another stage"
        },
        {
          "evento": "venta.ganada",
          "nombre": "Sale Won",
          "cuando": "a sale is won"
        },
        {
          "evento": "venta.perdida",
          "nombre": "Sale Lost",
          "cuando": "a sale is lost"
        }
      ]
    },
    {
      "clave": "tareas",
      "cosa": "Task",
      "nombre": "Watch Tasks",
      "eventos": [
        {
          "evento": "tarea.creada",
          "nombre": "New Task",
          "cuando": "a task is created"
        },
        {
          "evento": "tarea.hecha",
          "nombre": "Task Done",
          "cuando": "a task is done"
        }
      ]
    }
  ],
  "acciones": [
    {
      "clave": "mandar_mensaje",
      "tipo": "accion",
      "metodo": "POST",
      "ruta": "/conversaciones/{conversacion}/mensajes",
      "cosa": "Message",
      "nombre": "Send Message",
      "que": "Sends a message to a customer, through the channel of the conversation.",
      "campos": [
        {
          "clave": "conversacion",
          "tipo": "texto",
          "nombre": "Conversation ID",
          "ayuda": "The conversation ID: every Centralwap trigger includes it, and so does “Find Conversation”.",
          "obligatorio": true
        },
        {
          "clave": "texto",
          "tipo": "largo",
          "obligatorio": true,
          "nombre": "Message",
          "ayuda": "What the customer gets. Up to 4,000 characters."
        }
      ],
      "ejemplo": {
        "id": "00000000-0000-4000-8000-000000000001",
        "texto": "Tu pedido ya salió.",
        "creado": "2026-12-10T14:03:00Z"
      }
    },
    {
      "clave": "guardar_cliente",
      "tipo": "accion",
      "metodo": "POST",
      "ruta": "/contactos",
      "fijo": {
        "actualizar": true
      },
      "cosa": "Customer",
      "nombre": "Create or Update Customer",
      "que": "Creates a customer. If one with that email or phone already exists, updates the fields you fill in.",
      "campos": [
        {
          "clave": "nombre",
          "tipo": "texto",
          "nombre": "Name",
          "ayuda": "Full name."
        },
        {
          "clave": "email",
          "tipo": "texto",
          "nombre": "Email",
          "ayuda": "At least one is needed: name, email or phone."
        },
        {
          "clave": "telefono",
          "tipo": "texto",
          "nombre": "Phone",
          "ayuda": "With the country code, for example +54 9 11 5555 0000."
        }
      ],
      "ejemplo": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "creado": "2026-12-10T14:03:00Z"
      }
    },
    {
      "clave": "crear_ticket",
      "tipo": "accion",
      "metodo": "POST",
      "ruta": "/tickets",
      "cosa": "Ticket",
      "nombre": "Create Ticket",
      "que": "Creates a ticket for the team.",
      "campos": [
        {
          "clave": "titulo",
          "tipo": "texto",
          "obligatorio": true,
          "nombre": "Title",
          "ayuda": "Up to 140 characters."
        },
        {
          "clave": "detalle",
          "tipo": "largo",
          "nombre": "Details",
          "ayuda": "What happened. Only the team sees it."
        },
        {
          "clave": "prioridad",
          "tipo": "opciones",
          "nombre": "Priority",
          "ayuda": "Normal if left empty.",
          "defecto": "normal",
          "opciones": [
            [
              "baja",
              "Low"
            ],
            [
              "normal",
              "Normal"
            ],
            [
              "alta",
              "High"
            ],
            [
              "urgente",
              "Urgent"
            ]
          ]
        },
        {
          "clave": "area",
          "tipo": "area",
          "nombre": "Team",
          "ayuda": "The team that gets it."
        },
        {
          "clave": "persona",
          "tipo": "persona",
          "nombre": "Team Member",
          "ayuda": "The team member who gets it."
        },
        {
          "clave": "conversacion",
          "tipo": "texto",
          "nombre": "Conversation ID",
          "ayuda": "The conversation ID: every Centralwap trigger includes it, and so does “Find Conversation”."
        },
        {
          "clave": "contacto",
          "tipo": "texto",
          "nombre": "Customer ID",
          "ayuda": "The customer ID: every Centralwap trigger includes it, and so does “Find Customer”."
        }
      ],
      "ejemplo": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 7,
        "titulo": "No le llegó el pedido",
        "estado": "nuevo",
        "prioridad": "alta",
        "creado": "2026-12-10T14:03:00Z",
        "resuelto": null,
        "area": "Ventas",
        "asignado": "Lucía Gómez",
        "contacto": null
      }
    },
    {
      "clave": "crear_tarea",
      "tipo": "accion",
      "metodo": "POST",
      "ruta": "/tareas",
      "cosa": "Task",
      "nombre": "Create Task",
      "que": "Leaves a task for a team member or a team.",
      "campos": [
        {
          "clave": "texto",
          "tipo": "texto",
          "obligatorio": true,
          "nombre": "Task",
          "ayuda": "Up to 200 characters."
        },
        {
          "clave": "detalle",
          "tipo": "largo",
          "nombre": "Details",
          "ayuda": "Up to 2,000 characters."
        },
        {
          "clave": "dia",
          "tipo": "fecha",
          "nombre": "Date",
          "ayuda": "The person in charge is reminded that day. Today or later."
        },
        {
          "clave": "hora",
          "tipo": "texto",
          "nombre": "Time",
          "ayuda": "For example 14:30. Only if there is a date."
        },
        {
          "clave": "persona",
          "tipo": "persona",
          "nombre": "Team Member",
          "ayuda": "Who does it. If you choose no person and no team, it goes to whoever created the API key."
        },
        {
          "clave": "area",
          "tipo": "area",
          "nombre": "Team",
          "ayuda": "The team that gets it."
        },
        {
          "clave": "contacto",
          "tipo": "texto",
          "nombre": "Customer ID",
          "ayuda": "The customer ID: every Centralwap trigger includes it, and so does “Find Customer”."
        },
        {
          "clave": "conversacion",
          "tipo": "texto",
          "nombre": "Conversation ID",
          "ayuda": "The conversation ID: every Centralwap trigger includes it, and so does “Find Conversation”."
        }
      ],
      "ejemplo": {
        "id": "00000000-0000-4000-8000-000000000001",
        "texto": "Llamar para coordinar el envío",
        "detalle": "",
        "dia": "2026-12-31",
        "hora": "10:00",
        "asignado": "Lucía Gómez",
        "area": null,
        "creada": "2026-12-10T14:03:00Z"
      }
    },
    {
      "clave": "buscar_cliente",
      "tipo": "busqueda",
      "metodo": "GET",
      "ruta": "/contactos",
      "lista": true,
      "cosa": "Customer",
      "nombre": "Find Customer",
      "que": "Finds a customer by name, email or phone.",
      "campos": [
        {
          "clave": "buscar",
          "tipo": "texto",
          "obligatorio": true,
          "nombre": "Search",
          "ayuda": "The email, phone or name, or part of it."
        }
      ],
      "ejemplo": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "creado": "2026-12-10T14:03:00Z"
      }
    },
    {
      "clave": "buscar_conversacion",
      "tipo": "busqueda",
      "metodo": "GET",
      "ruta": "/conversaciones",
      "lista": true,
      "cosa": "Conversation",
      "nombre": "Find Conversation",
      "que": "Finds the conversations of a customer, most recent first.",
      "campos": [
        {
          "clave": "contacto",
          "tipo": "texto",
          "nombre": "Customer ID",
          "ayuda": "The customer ID: every Centralwap trigger includes it, and so does “Find Customer”.",
          "obligatorio": true
        }
      ],
      "ejemplo": {
        "id": "00000000-0000-4000-8000-000000000001",
        "estado": "abierta",
        "canal": "web",
        "creada": "2026-12-10T14:00:00Z",
        "ultimo": "2026-12-10T14:03:00Z",
        "ultimo_texto": "Hola, ¿tienen talle 42?",
        "area": "Ventas",
        "asignada": null,
        "tema": null,
        "contacto": {
          "id": "00000000-0000-4000-8000-000000000001",
          "numero": 12,
          "nombre": "Marta Vera",
          "email": "marta@ejemplo.com",
          "telefono": "+54 9 11 5555 0000",
          "creado": "2026-12-10T14:03:00Z"
        }
      }
    }
  ],
  "textos": {
    "cuando": "Triggers when ",
    "aviso": "Starts the workflow when something happens in Centralwap",
    "acciones": "Sends messages and creates customers, tickets and tasks in Centralwap",
    "eventos": "Events",
    "que_hacer": "Operation",
    "mas": "Additional Fields",
    "mas_boton": "Add Field",
    "cuantos": "Limit",
    "cuantos_ayuda": "Up to 100.",
    "sin_elegir": "None",
    "libre": "Make an API Call",
    "libre_que": "Performs an arbitrary authorized API call."
  },
  "datos": {
    "id": "Event ID",
    "evento": "Event",
    "version": "Version",
    "fecha": "Date",
    "empresa": "Company",
    "conversacion": "Conversation",
    "contacto": "Customer",
    "mensaje": "Message",
    "asignada": "Assigned To",
    "derivacion": "Handoff",
    "ticket": "Ticket",
    "venta": "Sale",
    "tarea": "Task",
    "contacto.datos": "Custom Fields",
    "contacto.creado": "Customer Since",
    "empresa.id": "Company ID",
    "empresa.nombre": "Company Name",
    "conversacion.id": "Conversation ID",
    "conversacion.canal": "Channel",
    "conversacion.estado": "Conversation Status",
    "conversacion.area": "Team",
    "conversacion.pagina": "Page",
    "conversacion.link": "Conversation Link",
    "contacto.id": "Customer ID",
    "contacto.numero": "Customer Number",
    "contacto.nombre": "Customer Name",
    "contacto.email": "Customer Email",
    "contacto.telefono": "Customer Phone",
    "contacto.link": "Customer Link",
    "mensaje.id": "Message ID",
    "mensaje.texto": "Message Text",
    "mensaje.de": "Sender Type",
    "mensaje.nombre": "Sender Name",
    "mensaje.fecha": "Message Date",
    "asignada.persona": "Assigned Person",
    "asignada.area": "Assigned Team",
    "derivacion.cami": "Handed Off By",
    "derivacion.area": "Receiving Team",
    "derivacion.motivo": "Reason",
    "derivacion.resumen": "Summary",
    "derivacion.hay_equipo": "Team Available",
    "etiqueta": "Tag",
    "anotados": "Saved Details",
    "ticket.id": "Ticket ID",
    "ticket.numero": "Ticket Number",
    "ticket.titulo": "Ticket Title",
    "ticket.estado": "Ticket Status",
    "ticket.prioridad": "Priority",
    "ticket.area": "Ticket Team",
    "ticket.asignado": "Ticket Assignee",
    "ticket.link": "Ticket Link",
    "venta.id": "Sale ID",
    "venta.titulo": "Sale Title",
    "venta.monto": "Amount",
    "venta.moneda": "Currency",
    "venta.estado": "Sale Status",
    "venta.cierre": "Close Date",
    "venta.etapa": "Stage",
    "venta.motivo": "Lost Reason",
    "venta.asignado": "Sale Assignee",
    "venta.link": "Sale Link",
    "tarea.id": "Task ID",
    "tarea.texto": "Task Text",
    "tarea.dia": "Task Date",
    "tarea.hora": "Task Time",
    "tarea.hecha": "Done",
    "tarea.hecha_por": "Done By",
    "tarea.asignado": "Task Assignee",
    "tarea.link": "Task Link"
  },
  "ejemplos": {
    "conversacion.creada": {
      "id": "ejemplo",
      "evento": "conversacion.creada",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "conversacion.cerrada": {
      "id": "ejemplo",
      "evento": "conversacion.cerrada",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "cerrada",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "conversacion.reabierta": {
      "id": "ejemplo",
      "evento": "conversacion.reabierta",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "conversacion.asignada": {
      "id": "ejemplo",
      "evento": "conversacion.asignada",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "asignada": {
        "persona": "Lucía Gómez",
        "area": "Ventas"
      }
    },
    "conversacion.derivada": {
      "id": "ejemplo",
      "evento": "conversacion.derivada",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "derivacion": {
        "cami": "Cami",
        "area": "Ventas",
        "motivo": "pidio_persona",
        "resumen": "Quiere cambiar el talle de su compra.",
        "hay_equipo": true
      }
    },
    "conversacion.plazo_vencido": {
      "id": "ejemplo",
      "evento": "conversacion.plazo_vencido",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "mensaje.recibido": {
      "id": "ejemplo",
      "evento": "mensaje.recibido",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "mensaje": {
        "id": "00000000-0000-4000-8000-000000000001",
        "texto": "Hola, ¿tienen talle 42?",
        "de": "cliente",
        "fecha": "2026-12-10T14:03:00Z"
      }
    },
    "mensaje.enviado": {
      "id": "ejemplo",
      "evento": "mensaje.enviado",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "mensaje": {
        "id": "00000000-0000-4000-8000-000000000001",
        "texto": "Sí, tenemos en negro y en gris.",
        "de": "equipo",
        "fecha": "2026-12-10T14:03:00Z",
        "nombre": "Lucía Gómez"
      }
    },
    "contacto.creado": {
      "id": "ejemplo",
      "evento": "contacto.creado",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "contacto.datos": {
      "id": "ejemplo",
      "evento": "contacto.datos",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "anotados": [
        "nombre",
        "email"
      ]
    },
    "contacto.etiqueta": {
      "id": "ejemplo",
      "evento": "contacto.etiqueta",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "etiqueta": "Mayorista"
    },
    "ticket.creado": {
      "id": "ejemplo",
      "evento": "ticket.creado",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "ticket": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 7,
        "titulo": "No le llegó el pedido",
        "estado": "nuevo",
        "prioridad": "alta",
        "area": "Ventas",
        "asignado": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "ticket.estado": {
      "id": "ejemplo",
      "evento": "ticket.estado",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "ticket": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 7,
        "titulo": "No le llegó el pedido",
        "estado": "resuelto",
        "prioridad": "alta",
        "area": "Ventas",
        "asignado": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "ticket.plazo_vencido": {
      "id": "ejemplo",
      "evento": "ticket.plazo_vencido",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "ticket": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 7,
        "titulo": "No le llegó el pedido",
        "estado": "nuevo",
        "prioridad": "alta",
        "area": "Ventas",
        "asignado": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "venta.creada": {
      "id": "ejemplo",
      "evento": "venta.creada",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "venta": {
        "id": "00000000-0000-4000-8000-000000000001",
        "titulo": "Zapatillas para correr",
        "monto": 80000,
        "moneda": "ARS",
        "estado": "abierta",
        "cierre": "2026-12-31",
        "etapa": "Presupuesto enviado",
        "asignado": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "venta.etapa": {
      "id": "ejemplo",
      "evento": "venta.etapa",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "venta": {
        "id": "00000000-0000-4000-8000-000000000001",
        "titulo": "Zapatillas para correr",
        "monto": 80000,
        "moneda": "ARS",
        "estado": "abierta",
        "cierre": "2026-12-31",
        "etapa": "Presupuesto enviado",
        "asignado": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "venta.ganada": {
      "id": "ejemplo",
      "evento": "venta.ganada",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "venta": {
        "id": "00000000-0000-4000-8000-000000000001",
        "titulo": "Zapatillas para correr",
        "monto": 80000,
        "moneda": "ARS",
        "estado": "ganada",
        "cierre": "2026-12-31",
        "etapa": "Presupuesto enviado",
        "asignado": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "venta.perdida": {
      "id": "ejemplo",
      "evento": "venta.perdida",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "venta": {
        "id": "00000000-0000-4000-8000-000000000001",
        "titulo": "Zapatillas para correr",
        "monto": 80000,
        "moneda": "ARS",
        "estado": "perdida",
        "cierre": "2026-12-31",
        "etapa": "Presupuesto enviado",
        "asignado": "Lucía Gómez",
        "motivo": "Precio",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "tarea.creada": {
      "id": "ejemplo",
      "evento": "tarea.creada",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "tarea": {
        "id": "00000000-0000-4000-8000-000000000001",
        "texto": "Llamar para coordinar el envío",
        "dia": "2026-12-31",
        "hora": "10:00",
        "hecha": false,
        "asignado": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    },
    "tarea.hecha": {
      "id": "ejemplo",
      "evento": "tarea.hecha",
      "version": "2026-12-10",
      "fecha": "2026-12-10T14:03:00Z",
      "empresa": {
        "id": "00000000-0000-4000-8000-000000000001",
        "nombre": "Mi empresa"
      },
      "conversacion": {
        "id": "00000000-0000-4000-8000-000000000001",
        "canal": "web",
        "estado": "abierta",
        "area": "Ventas",
        "pagina": "https://ejemplo.com/productos",
        "link": "https://app.centralwap.com/panel/"
      },
      "contacto": {
        "id": "00000000-0000-4000-8000-000000000001",
        "numero": 12,
        "nombre": "Marta Vera",
        "email": "marta@ejemplo.com",
        "telefono": "+54 9 11 5555 0000",
        "datos": {
          "Número de pedido": "A-1024"
        },
        "link": "https://app.centralwap.com/panel/"
      },
      "tarea": {
        "id": "00000000-0000-4000-8000-000000000001",
        "texto": "Llamar para coordinar el envío",
        "dia": "2026-12-31",
        "hora": "10:00",
        "hecha": true,
        "asignado": "Lucía Gómez",
        "hecha_por": "Lucía Gómez",
        "link": "https://app.centralwap.com/panel/"
      }
    }
  }
};
