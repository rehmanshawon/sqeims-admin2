export default [
  {
    path: "/user",
    layout: false,
    routes: [
      {
        name: "Login",
        path: "/user/login",
        component: "./User/Login",
      },
      {
        name: "Login",
        path: "/user/forget-password",
        component: "./User/ForgetPassword",
      },
      {
        name: "Login",
        path: "/user/reset-password/:token",
        component: "./User/ResetPassword",
      },
      {
        name: "Login",
        path: "/user/saml/callback",
        component: "./User/SamlCallbackHandler",
      },
    ],
  },
  // {
  //   path: "/",
  //   name: "dashboard",
  //   icon: "BarChartOutlined", //BarChartOutlined or Fund
  //   component: "./Dashboard/index",
  // },
  {
    path: "/einvoices",
    name: "E-Invoices",
    icon: "/icons/einvoice.svg", //Custom home icon
    component: "./Home/pages/index",
    access: "canAccess",
    permission: [
      {
        resource: "invoice",
        action: "read",
        possession: "any",
      },
    ],
  },
  {
    name: "Add e-Invoice",
    icon: "/icons/plus.svg",
    path: "/BulkUpload",
    component: "./BulkUpload/Pages/BulkUpload",
    access: "canAccess",
    hideInBreadcrumb: true,
    permission: [
      {
        resource: "user",
        action: "read",
        possession: "any",
      },
    ],
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    icon: "/icons/dashboard.svg", //Custom dashboard icon
    component: "./Dashboard/index",
    access: "canAccess",
    permission: [
      {
        resource: "dashboard",
        action: "read",
        possession: "any",
      },
    ],
  },

  {
    path: "/taxation",
    name: "Taxation",
    icon: "/icons/tax.svg", //Custom dashboard icon
    component: "./Taxation/index",
    access: "canAccess",
    permission: [
      {
        resource: "taxation",
        action: "read",
        possession: "any",
      },
    ],
  },
  // {
  //   path: "/invoice-list",
  //   name: "Invoice List",
  //   icon: "UnorderedListOutlined",
  //   component: "./Invoice/pages/InvoiceList",
  //   access: 'canAccess',
  //   permission:[
  //     {
  //       "resource": "invoice",
  //       "action": "read",
  //       "possession": "any"
  //     }
  //   ]
  // },
  {
    path: "/invoice/view/:eInvoiceNo",
    component: "./Home/pages/SingleInvoiceView",
    access: "canAccess",
    permission: [
      {
        resource: "invoice",
        action: "read",
        possession: "any",
      },
    ],
  },
  {
    path: "/my-profile",
    name: "My Profile",
    hideInMenu: true, // will hide from menu
    component: "./MyProfile/pages/MyProfile",
  },

  {
    name: "admin-panel",
    icon: "/icons/setting.svg",
    path: "/admin-panel",
    routes: [
      {
        path: "/admin-panel/users",
        name: "Users",
        icon: "/icons/users.svg",
        component: "./Users/Pages/UserList",
        hideInBreadcrumb: true,
        access: "canAccess",
        permission: [
          {
            resource: "user",
            action: "read",
            possession: "any",
          },
        ],
      },
      {
        path: "/admin-panel/user/create",
        // name: "Add",
        component: "./Users/Pages/AddUser",
        access: "canAccess",
        permission: [
          {
            resource: "user",
            action: "create",
            possession: "any",
          },
        ],
      },
      {
        path: "/admin-panel/user/edit/:id",
        component: "./Users/Pages/EditUser",
        access: "canAccess",
        permission: [
          {
            resource: "user",
            action: "update",
            possession: "any",
          },
        ],
      },
      {
        path: "/admin-panel/entities",
        name: "Entities",
        icon: "/icons/department.svg",
        component: "./AdminPanel/Departments/Pages/DepartmentList",
        hideInBreadcrumb: true,
        access: "canAccess",
        permission: [
          {
            resource: "department",
            action: "read",
            possession: "any",
          },
        ],
      },
      {
        path: "/admin-panel/entities/add-entity",
        component: "./AdminPanel/Departments/Pages/AddDepartment",
        hideInBreadcrumb: true,
        access: "canAccess",
        permission: [
          {
            resource: "department",
            action: "create",
            possession: "any",
          },
        ],
      },
      {
        path: "/admin-panel/entities/edit-entity/:id",
        component: "./AdminPanel/Departments/Pages/EditDepartment",
        hideInBreadcrumb: true,
        access: "canAccess",
        permission: [
          {
            resource: "department",
            action: "update",
            possession: "any",
          },
        ],
      },
    ],
  },

  {
    path: "/notifications",
    // name: "Notifications",
    // icon: "/icons/notification.svg",
    component: "./Notification/pages/index.tsx",
    // breadcrumbName: 'Dashboard',
    // access: "canAccess",
    // permission: [
    //   {
    //     resource: "notification",
    //     action: "read",
    //     possession: "any",
    //   },
    // ],
  },

  {
    path: "/informationcenter",
    name: "Information Center",
    icon: "/icons/filled.svg",
    component: "./InformationCenter/index.tsx",
  },

  // Settings Route Configuration

  {
    name: "Settings",
    icon: "/icons/setting.svg",
    path: "/settings",
    access: "canAccess",
    permission: [
      {
        resource: "setting",
        action: "read",
        possession: "any",
      },
    ],
    routes: [
      //Mapping
      {
        name: "Mapping",
        path: "/settings/mapping",
        icon: "",
        hideInBreadcrumb: true,
        access: "canAccess",
        component: "./Mapping/index.tsx",
        permission: [
          {
            resource: "setting",
            action: "read",
            possession: "any",
          },
        ],
      },
    ],
  },

  // Administration Route Configuration

  {
    name: "Administration",
    icon: "/icons/admin.svg",
    path: "/administrator",
    access: "canAccess",
    permission: [
      {
        resource: "administrator",
        action: "read",
        possession: "any",
      },
    ],
    routes: [
      // Basic Settings
      {
        path: "/administrator/basic-settings",
        name: "Basic Settings",
        component: "./SQEIMSSettings/BasicSettings/page/BasicTab",
        access: "canAccess",
        hideInBreadcrumb: true,
        permission: [
          {
            resource: "administrator",
            action: "read",
            possession: "any",
          },
        ],
      },
      // Application Settings
      {
        path: "/administrator/application-settings",
        name: "Application Settings",
        component: "./Application",
        access: "canAccess",
        hideInBreadcrumb: true,
        permission: [
          {
            resource: "administrator",
            action: "read",
            possession: "any",
          },
        ],
      },

      // Users
      {
        name: "Users",
        path: "/administrator/user",
        icon: "UserOutlined",
        hideInBreadcrumb: true,
        access: "canAccess",
        permission: [
          {
            resource: "administrator",
            action: "read",
            possession: "any",
          },
        ],
        routes: [
          // {
          //   path: "/administrator/user/list",
          //   name: "Users",
          //   icon: "UnorderedListOutlined",
          //   component: "./Users/Pages/UserList",
          //   access: "canAccess",
          //   permission: [
          //     {
          //       resource: "user",
          //       action: "read",
          //       possession: "any",
          //     },
          //   ],
          // },
          // {
          //   path: "/administrator/user/edit/:id",
          //   component: "./Users/Pages/EditUser",
          //   access: "canAccess",
          //   permission: [
          //     {
          //       resource: "user",
          //       action: "update",
          //       possession: "any",
          //     },
          //   ],
          // },

          // Roles
          {
            path: "/administrator/user/role/list",
            name: "Roles",
            component: "./Roles/Pages/RoleList",
            access: "canAccess",
            permission: [
              {
                resource: "administrator",
                action: "read",
                possession: "any",
              },
            ],
          },
          {
            path: "/administrator/user/role/edit/:id",
            component: "./Roles/Pages/EditRoleByPermission",
            access: "canAccess",
            permission: [
              {
                resource: "administrator",
                action: "update",
                possession: "any",
              },
            ],
          },
          {
            path: "/administrator/user/permission/list",
            name: "Permissions",
            component: "./Permission/Pages/PermissionList",
            access: "canAccess",
            permission: [
              {
                resource: "permission",
                action: "read",
                possession: "any",
              },
            ],
          },
          {
            path: "/administrator/user/add-permission",
            component: "./Permission/Pages/AddPermission",
            access: "canAccess",
            permission: [
              {
                resource: "permission",
                action: "create",
                possession: "any",
              },
            ],
          },
          {
            path: "/administrator/user/permission/edit/:id",
            component: "./Permission/Pages/EditPermission",
            access: "canAccess",
            permission: [
              {
                resource: "permission",
                action: "update",
                possession: "any",
              },
            ],
          },
        ],
      },

      //Party

      // {
      //   name: "Party",
      //   icon: "UsergroupAddOutlined",
      //   path: "/administrator/party",
      //   access: "canAccess",
      //   permission: [
      //     {
      //       resource: "party",
      //       action: "read",
      //       possession: "any",
      //     },
      //   ],
      // hideInBreadcrumb: true,
      //   routes: [
      //     {
      //       path: "/administrator/party/party-list",
      //       name: "Party List",
      //       component: "./Party/Pages/PartyList",
      //       access: "canAccess",
      //       permission: [
      //         {
      //           resource: "party",
      //           action: "read",
      //           possession: "any",
      //         },
      //       ],
      //     },
      //     {
      //       path: "/administrator/party/add-party",
      //       name: "Add Party",
      //       component: "./Party/Pages/AddParty",
      //       access: "canAccess",
      //       permission: [
      //         {
      //           resource: "party",
      //           action: "create",
      //           possession: "any",
      //         },
      //       ],
      //     },
      //     {
      //       path: "/administrator/party/edit-party/:id",
      //       component: "./Party/Pages/EditParty",
      //       access: "canAccess",
      //       permission: [
      //         {
      //           resource: "party",
      //           action: "update",
      //           possession: "any",
      //         },
      //       ],
      //     },
      //   ],
      // },
      // {
      //   path: "/administrator/invoices",
      //   name: "Invoices",
      //   icon: "/icons/invoices.svg",
      //   component: "./AdminPanel/Invoices/Pages/InvoiceManagement",
      //   access: "canAccess",
      //   permission: [
      //     {
      //       resource: "invoice",
      //       action: "read",
      //       possession: "any",
      //     },
      //   ],
      // },
    ],
  },

  {
    path: "/",
    redirect: "/einvoices",
  },

  {
    path: "/404",
    component: "./404",
  },

  {
    path: "/403",
    component: "./403",
  },

  {
    path: "/500",
    component: "./500",
  },

  {
    path: "*",
    layout: true,
    component: "./404",
  },
];
