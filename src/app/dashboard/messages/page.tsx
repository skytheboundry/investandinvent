import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockInvestors } from "@/lib/data";
import { Search, Send } from "lucide-react";

export default function MessagesPage() {
    const activeConversation = mockInvestors[0];

  return (
    <div className="h-[calc(100vh-10rem)]">
         <div className="grid h-full grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
                <CardHeader className="p-4">
                    <div className="relative">
                         <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                         <Input placeholder="Search conversations..." className="pl-10" />
                    </div>
                </CardHeader>
                <ScrollArea className="flex-1">
                    <div className="p-4 pt-0 space-y-2">
                    {mockInvestors.map((investor, index) => (
                        <div key={investor.id} className={`flex items-center gap-3 p-2 rounded-md cursor-pointer ${index === 0 ? 'bg-muted' : 'hover:bg-muted'}`}>
                            <Avatar>
                                <AvatarImage src={investor.avatarUrl} />
                                <AvatarFallback>{investor.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-semibold">{investor.name}</p>
                                <p className="text-sm text-muted-foreground truncate">Sounds interesting, let's talk...</p>
                            </div>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
            </Card>

            <Card className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
                <CardHeader className="flex flex-row items-center gap-4 border-b p-4">
                     <Avatar>
                        <AvatarImage src={activeConversation.avatarUrl} />
                        <AvatarFallback>{activeConversation.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h2 className="text-lg font-semibold">{activeConversation.name}</h2>
                </CardHeader>
                <CardContent className="flex-1 p-4">
                    <ScrollArea className="h-full">
                        <div className="space-y-4">
                            <div className="flex items-end gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={activeConversation.avatarUrl} />
                                    <AvatarFallback>{activeConversation.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div className="p-3 rounded-lg bg-muted max-w-xs">
                                    <p className="text-sm">Hello! I saw your project on ConnectSphere and I&apos;m very interested. Could you tell me more about your funding goals?</p>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 justify-end">
                                <div className="p-3 rounded-lg bg-primary text-primary-foreground max-w-xs">
                                    <p className="text-sm">Hi Alice! Thanks for reaching out. We&apos;re looking to raise $150k for 20% equity to scale our marketing and development teams.</p>
                                </div>
                                 <Avatar className="h-8 w-8">
                                    <AvatarImage src="https://picsum.photos/seed/user2/200/200" />
                                    <AvatarFallback>BW</AvatarFallback>
                                </Avatar>
                            </div>
                              <div className="flex items-end gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={activeConversation.avatarUrl} />
                                    <AvatarFallback>{activeConversation.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div className="p-3 rounded-lg bg-muted max-w-xs">
                                    <p className="text-sm">Sounds interesting, let&apos;s schedule a call to discuss this further.</p>
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </CardContent>
                <CardFooter className="p-4 border-t">
                    <div className="flex w-full items-center gap-2">
                        <Input placeholder="Type a message..." />
                        <Button size="icon" className="shrink-0">
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Send</span>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
         </div>
    </div>
  );
}
