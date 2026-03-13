import { RegistrationForm } from '@/components/registration-form';
import { KivoLogo } from '@/components/ui/logo';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 py-12">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-center">
          <KivoLogo className="h-10 w-auto" />
        </div>
        
        <Card className="shadow-2xl shadow-primary/10 border-primary/20 backdrop-blur-sm bg-card/90">
          <CardHeader className="space-y-2 text-center pb-2">
            <h1 className="text-3xl font-headline font-black tracking-tight uppercase">New Account</h1>
            <p className="text-sm text-muted-foreground">Enter your details to join the Kivo community.</p>
          </CardHeader>
          <CardContent className="pt-6">
            <RegistrationForm />
          </CardContent>
        </Card>

        <p className="text-center text-[10px] uppercase tracking-widest text-muted-foreground/50">
          Security Protocol Enabled • v2.4.0
        </p>
      </div>
    </div>
  );
}