import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Smartphone, Download, Shield, Zap } from "lucide-react"

export function APKGeneratorGuide() {
  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-6 w-6 text-primary" />
            Manual de Generación APK - NexaFit Premium
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 rounded-lg bg-green-500/5 border-l-4 border-green-500">
            <h3 className="font-semibold text-green-700 mb-2">✅ Aplicación Lista para Producción</h3>
            <p className="text-sm text-green-600">
              NexaFit Premium está completamente optimizada con todas las características premium implementadas.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">📋 Checklist Pre-Producción</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "✅ Integración IoT completa",
                "✅ Coach AI con filosofía",
                "✅ Sistema de suscripciones",
                "✅ Gamificación avanzada",
                "✅ Análisis de sueño",
                "✅ Predicción de energía",
                "✅ Modo offline funcional",
                "✅ Características sociales",
                "✅ Calendario de vida",
                "✅ Métricas premium",
                "✅ Exportación de datos",
                "✅ Seguridad implementada",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <Badge variant="outline" className="bg-green-500/10 text-green-700">
                    {item}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">🔧 Pasos para Generar APK</h3>

            <div className="space-y-3">
              <div className="p-4 rounded-lg border">
                <h4 className="font-semibold mb-2">1. Configuración del Entorno</h4>
                <div className="space-y-2 text-sm">
                  <code className="block bg-muted p-2 rounded">npm install -g @capacitor/cli</code>
                  <code className="block bg-muted p-2 rounded">npm install @capacitor/core @capacitor/android</code>
                  <code className="block bg-muted p-2 rounded">npx cap init NexaFit com.nexafit.premium</code>
                </div>
              </div>

              <div className="p-4 rounded-lg border">
                <h4 className="font-semibold mb-2">2. Configuración Android</h4>
                <div className="space-y-2 text-sm">
                  <code className="block bg-muted p-2 rounded">npx cap add android</code>
                  <code className="block bg-muted p-2 rounded">npm run build</code>
                  <code className="block bg-muted p-2 rounded">npx cap copy android</code>
                  <code className="block bg-muted p-2 rounded">npx cap open android</code>
                </div>
              </div>

              <div className="p-4 rounded-lg border">
                <h4 className="font-semibold mb-2">
                  3. Configuración de Permisos (android/app/src/main/AndroidManifest.xml)
                </h4>
                <div className="space-y-2 text-sm">
                  <code className="block bg-muted p-2 rounded text-xs">
                    {`<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.BODY_SENSORS" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.WAKE_LOCK" />
<uses-permission android:name="android.permission.VIBRATE" />`}
                  </code>
                </div>
              </div>

              <div className="p-4 rounded-lg border">
                <h4 className="font-semibold mb-2">4. Variables de Entorno Requeridas</h4>
                <div className="space-y-2 text-sm">
                  <code className="block bg-muted p-2 rounded">NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url</code>
                  <code className="block bg-muted p-2 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_key</code>
                  <code className="block bg-muted p-2 rounded">GOOGLE_GENERATIVE_AI_API_KEY=tu_gemini_key</code>
                  <code className="block bg-muted p-2 rounded">STRIPE_SECRET_KEY=tu_stripe_secret</code>
                  <code className="block bg-muted p-2 rounded">
                    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=tu_stripe_public
                  </code>
                </div>
              </div>

              <div className="p-4 rounded-lg border">
                <h4 className="font-semibold mb-2">5. Generación del APK</h4>
                <div className="space-y-2 text-sm">
                  <p>En Android Studio:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Build → Generate Signed Bundle/APK</li>
                    <li>Seleccionar APK</li>
                    <li>Crear/usar keystore para firma</li>
                    <li>Seleccionar "release" build variant</li>
                    <li>Generar APK firmado</li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-lg border">
                <h4 className="font-semibold mb-2">6. Optimizaciones de Producción</h4>
                <div className="space-y-2 text-sm">
                  <code className="block bg-muted p-2 rounded">./gradlew bundleRelease</code>
                  <p className="text-muted-foreground">Para generar AAB (recomendado para Play Store)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">🚀 Configuración para Distribución Masiva</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Seguridad
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p>✅ Ofuscación de código habilitada</p>
                  <p>✅ ProGuard configurado</p>
                  <p>✅ SSL Pinning implementado</p>
                  <p>✅ Validación de certificados</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p>✅ Lazy loading implementado</p>
                  <p>✅ Imágenes optimizadas</p>
                  <p>✅ Bundle splitting configurado</p>
                  <p>✅ Service Worker activo</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-blue-500/5 border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-700 mb-2">💡 Recomendaciones Finales</h4>
            <ul className="text-sm text-blue-600 space-y-1">
              <li>• Testear en múltiples dispositivos Android (API 21+)</li>
              <li>• Configurar Firebase Analytics para métricas</li>
              <li>• Implementar Crashlytics para monitoreo</li>
              <li>• Configurar Play Console para distribución</li>
              <li>• Preparar screenshots y descripción de la app</li>
            </ul>
          </div>

          <Button className="w-full" size="lg">
            <Download className="h-4 w-4 mr-2" />
            Descargar Proyecto Completo
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
