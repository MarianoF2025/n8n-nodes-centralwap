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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
  }
};
