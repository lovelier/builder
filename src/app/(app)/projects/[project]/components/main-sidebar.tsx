"use client";

import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  IconBrandFigma,
  IconFiles,
  IconListTree,
  IconTree,
} from "@tabler/icons-react";
import MainSidebarPages from "./main-sidebar-pages";
import { Separator } from "@/components/ui/separator";
import MainSidebarLayers from "./main-sidebar-layers";
import MainSidebarComponents from "./main-sidebar-components";

const data = {
  navMain: [
    {
      title: "Pages",
      icon: IconFiles,
      page: <MainSidebarPages cmdType="pages" />,
    },
    {
      title: "Layers",
      icon: IconBrandFigma,
      page: <MainSidebarLayers cmdType="layers" />,
    },
    {
      title: "Components",
      icon: IconListTree,
      page: <MainSidebarComponents cmdType="components" />,
    },
  ],
  navMain2: [
    {
      title: "Main1",
      icon: IconFiles,
      page: <MainSidebarPages cmdType="Main1" />,
    },
    {
      title: "Main2",
      icon: IconBrandFigma,
      page: <MainSidebarPages cmdType="Main2" />,
    },
    {
      title: "Main3",
      icon: IconListTree,
      page: <MainSidebarPages cmdType="Main3" />,
    },
  ],
};

export default function MainSidebar() {
  const [activeItem, setActiveItem] = useState(data.navMain[0]);
  // const [mails, setMails] = React.useState(data.mails);
  const { setOpen } = useSidebar();

  return (
    <Sidebar
      side="left"
      collapsible="icon"
      variant="sidebar"
      className="top-(--editor-header-height) h-[calc(100svh-var(--editor-header-height))]! w-80 overflow-hidden *:data-[sidebar=sidebar]:flex-row"
    >
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
      >
        {/* <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Acme Inc</span>
                  <span className="truncate text-xs">Enterprise</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader> */}
        <SidebarContent>
          <SidebarGroup className="p-1">
            <SidebarGroupContent className="">
              <SidebarMenu className="gap-2">
                {data.navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item);
                        // const mail = data.mails.sort(() => Math.random() - 0.5);
                        // setMails(
                        //   mail.slice(
                        //     0,
                        //     Math.max(5, Math.floor(Math.random() * 10) + 1)
                        //   )
                        // );
                        setOpen(true);
                      }}
                      isActive={activeItem?.title === item.title}
                      className="p-2 h-auto aspect-square data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground hover:data-[active=false]:bg-muted"
                    >
                      <item.icon
                        style={{
                          width: "100%",
                          height: "100%",
                        }}
                      />
                      {/* <span>{item.title}</span> */}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
            <Separator className="px-1 my-2" />
            <SidebarGroupContent className="">
              <SidebarMenu className="gap-2">
                {data.navMain2.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item);
                        // const mail = data.mails.sort(() => Math.random() - 0.5);
                        // setMails(
                        //   mail.slice(
                        //     0,
                        //     Math.max(5, Math.floor(Math.random() * 10) + 1)
                        //   )
                        // );
                        setOpen(true);
                      }}
                      isActive={activeItem?.title === item.title}
                      className="p-2 h-auto aspect-square data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground hover:data-[active=false]:bg-muted"
                    >
                      <item.icon
                        style={{
                          width: "100%",
                          height: "100%",
                        }}
                      />
                      {/* <span>{item.title}</span> */}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>{" "}
          </SidebarGroup>
          {/* <SidebarSeparator className="mx-2" /> */}
          {/* <SidebarGroup className="p-1">

          </SidebarGroup> */}
        </SidebarContent>
      </Sidebar>

      {/* This is the second sidebar */}
      {/* We disable collapsible and let it fill remaining space */}
      {activeItem && activeItem.page}

      {/* <Sidebar collapsible="none" className="hidden flex-1 md:flex">
        <SidebarContent>
          <SidebarGroup className="px-0">
            <SidebarGroupContent>
              <MainSidebarContent cmdType={activeItem?.title || ""} />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar> */}
      {/* <Tabs defaultValue="account">
        <SidebarHeader>
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
        </SidebarHeader>
        <TabsContent value="account">
          <SidebarContent>
            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>
                  Make changes to your account here. Click save when you&apos;re
                  done.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-name">Name</Label>
                  <Input id="tabs-demo-name" defaultValue="Pedro Duarte" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-username">Username</Label>
                  <Input id="tabs-demo-username" defaultValue="@peduarte" />
                </div>
              </CardContent>
              <CardFooter>
                <Button>Save changes</Button>
              </CardFooter>
            </Card>
          </SidebarContent>
        </TabsContent>
        <TabsContent value="password">
          <SidebarContent>
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
                <CardDescription>
                  Change your password here. After saving, you&apos;ll be logged
                  out.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-current">Current password</Label>
                  <Input id="tabs-demo-current" type="password" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-new">New password</Label>
                  <Input id="tabs-demo-new" type="password" />
                </div>
              </CardContent>
              <CardFooter>
                <Button>Save password</Button>
              </CardFooter>
            </Card>
          </SidebarContent>
        </TabsContent>
      </Tabs> */}
    </Sidebar>
  );
}

// function IconSidebar() {
//   const [activeItem, setActiveItem] = useState(data.navMain[0]);
//   // const [mails, setMails] = React.useState(data.mails);
//   const { setOpen } = useSidebar();

//   return (
//     <Sidebar
//       collapsible="none"
//       className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
//     >
//       {/* <SidebarHeader>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
//               <a href="#">
//                 <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
//                   <Command className="size-4" />
//                 </div>
//                 <div className="grid flex-1 text-left text-sm leading-tight">
//                   <span className="truncate font-medium">Acme Inc</span>
//                   <span className="truncate text-xs">Enterprise</span>
//                 </div>
//               </a>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader> */}
//       <SidebarContent>
//         <SidebarGroup className="p-1">
//           <SidebarGroupContent className="">
//             <SidebarMenu className="gap-2">
//               {data.navMain.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     tooltip={{
//                       children: item.title,
//                       hidden: false,
//                     }}
//                     onClick={() => {
//                       setActiveItem(item);
//                       // const mail = data.mails.sort(() => Math.random() - 0.5);
//                       // setMails(
//                       //   mail.slice(
//                       //     0,
//                       //     Math.max(5, Math.floor(Math.random() * 10) + 1)
//                       //   )
//                       // );
//                       setOpen(true);
//                     }}
//                     isActive={activeItem?.title === item.title}
//                     className="p-2 h-auto aspect-square data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground hover:data-[active=false]:bg-muted"
//                   >
//                     <item.icon
//                       style={{
//                         width: "100%",
//                         height: "100%",
//                       }}
//                     />
//                     {/* <span>{item.title}</span> */}
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//         <SidebarSeparator />
//         <SidebarGroup className="p-1">
//           <SidebarGroupContent className="">
//             <SidebarMenu className="gap-2">
//               {data.navMain2.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     tooltip={{
//                       children: item.title,
//                       hidden: false,
//                     }}
//                     onClick={() => {
//                       setActiveItem(item);
//                       // const mail = data.mails.sort(() => Math.random() - 0.5);
//                       // setMails(
//                       //   mail.slice(
//                       //     0,
//                       //     Math.max(5, Math.floor(Math.random() * 10) + 1)
//                       //   )
//                       // );
//                       setOpen(true);
//                     }}
//                     isActive={activeItem?.title === item.title}
//                     className="p-2 h-auto aspect-square data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground hover:data-[active=false]:bg-muted"
//                   >
//                     <item.icon
//                       style={{
//                         width: "100%",
//                         height: "100%",
//                       }}
//                     />
//                     {/* <span>{item.title}</span> */}
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//     </Sidebar>
//   );
// }
