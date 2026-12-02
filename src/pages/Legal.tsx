import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Globe } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Legal = () => {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.resolvedLanguage?.startsWith("ru") ?? false;

  const entitySection = (
    <section>
      <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.entity')}</h2>
      <p>{t('legal.entityIntro')}</p>
      <dl className="mt-4 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {[
          ["legal.entityNameLabel", "legal.entityName"],
          ["legal.entityAddressLabel", "legal.entityAddress"],
          ["legal.entityRegistrationLabel", "legal.entityRegistration"],
          ["legal.entityCountryLabel", "legal.entityCountry"],
        ].map(([label, value]) => (
          <div key={label} className="bg-background p-4">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">{t(label)}</dt>
            <dd className="mt-1 text-foreground">{t(value)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm">{t('legal.entityNote')}</p>
    </section>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />{t('legal.back')}</Link>

        <div className="flex items-center justify-between gap-4 mb-8">
          <h1 className="text-4xl font-bold text-foreground">{t('footer.legal')}</h1>
          <Button variant="outline" size="sm" onClick={() => i18n.changeLanguage(isRussian ? 'en' : 'ru')} aria-label={isRussian ? 'Switch to English' : 'Переключить на русский'}>
            <Globe className="w-4 h-4" />{isRussian ? 'EN' : 'RU'}
          </Button>
        </div>

        <Tabs defaultValue="privacy" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-auto mb-8">
            <TabsTrigger className="whitespace-normal text-center min-h-10" value="privacy">{t('legal.privacy')}</TabsTrigger>
            <TabsTrigger className="whitespace-normal text-center min-h-10" value="terms">{t('legal.terms')}</TabsTrigger>
          </TabsList>

          <TabsContent value="privacy">
            <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.general')}</h2>
                <p>{t('legal.privacyIntro')}</p>
                <p>{t('legal.privacyService')}</p>
                <p>{t('legal.privacyConsent')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.collection')}</h2>
                <p>{t('legal.collectionIntro')}</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>{t('legal.personalData')}</li>
                  <li>{t('legal.usageData')}</li>
                  <li>{t('legal.technicalData')}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.use')}</h2>
                <p>{t('legal.useIntro')}</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>{t('legal.provideServices')}</li>
                  <li>{t('legal.processPayments')}</li>
                  <li>{t('legal.serviceContact')}</li>
                  <li>{t('legal.security')}</li>
                  <li>{t('legal.compliance')}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.protection')}</h2>
                <p>{t('legal.protectionBody')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.sharing')}</h2>
                <p>{t('legal.sharingIntro')}</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>{t('legal.sharingServices')}</li>
                  <li>{t('legal.sharingLaw')}</li>
                  <li>{t('legal.sharingConsent')}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.rights')}</h2>
                <p>{t('legal.rightsIntro')}</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>{t('legal.accessData')}</li>
                  <li>{t('legal.correctData')}</li>
                  <li>{t('legal.deleteData')}</li>
                  <li>{t('legal.withdrawConsent')}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.cookies')}</h2>
                <p>{t('legal.cookiesBody')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.policyChanges')}</h2>
                <p>{t('legal.policyChangesBody')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.privacyContact')}</h2>
                <p>{t('legal.privacyContactIntro')}</p>
                <ul className="list-none space-y-2">
                  <li>Email: <a href="mailto:silk-esim@srsignal.com" className="text-primary hover:underline">silk-esim@srsignal.com</a></li>
                  <li>Telegram: <a href="https://t.me/Silk_eSIM_support_bot" className="text-primary hover:underline">@Silk_eSIM_support_bot</a></li>
                </ul>
              </section>

              {entitySection}

              <div className="pt-8 border-t border-border text-sm">
                <p>{t('legal.lastUpdated')}: {new Date().toLocaleDateString(isRussian ? "ru-RU" : "en-GB")}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="terms">
            <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.general')}</h2>
                <p>{t('legal.termsIntro')}</p>
                <p>{t('legal.termsAcceptance')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.scope')}</h2>
                <p>{t('legal.scopeBody')}</p>
                <p>{t('legal.intermediary')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.registration')}</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>{t('legal.registrationAccuracy')}</li>
                  <li>{t('legal.registrationSecurity')}</li>
                  <li>{t('legal.registrationBlock')}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.obligations')}</h2>
                <p>{t('legal.userObligations')}</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>{t('legal.lawfulUse')}</li>
                  <li>{t('legal.unlawfulUse')}</li>
                  <li>{t('legal.payPlans')}</li>
                </ul>
                <p>{t('legal.serviceObligations')}</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>{t('legal.providePlan')}</li>
                  <li>{t('legal.technicalSupport')}</li>
                  <li>{t('legal.protectData')}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.payments')}</h2>
                <p>{t('legal.paymentsBody')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.liability')}</h2>
                <p>{t('legal.liabilityBody')}</p>
                <p>{t('legal.risk')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.intellectualProperty')}</h2>
                <p>{t('legal.intellectualPropertyBody')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.termsChanges')}</h2>
                <p>{t('legal.termsChangesBody')}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">{t('legal.termsContact')}</h2>
                <p>{t('legal.termsContactIntro')}</p>
                <ul className="list-none space-y-2">
                  <li>
                    Email: <a href="mailto:silk-esim@srsignal.com" className="text-primary hover:underline">silk-esim@srsignal.com</a>
                  </li>
                  <li>
                    Telegram: <a href="https://t.me/Silk_eSIM_support_bot" className="text-primary hover:underline">@Silk_eSIM_support_bot</a>
                  </li>
                </ul>
              </section>

              {entitySection}

              <div className="pt-8 border-t border-border text-sm">
                <p>{t('legal.lastUpdated')}: {new Date().toLocaleDateString(isRussian ? "ru-RU" : "en-GB")}</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Legal;
