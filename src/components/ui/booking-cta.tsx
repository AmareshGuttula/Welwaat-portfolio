"use client";

import React, { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";

export function BookingCTA() {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi({ "namespace": "30min" });
            cal("inline", {
                elementOrSelector: "#my-cal-inline",
                calLink: "welwaat/30min",
            });

            cal("ui", {
                "styles": {
                    "branding": {
                        "brandColor": "#000000"
                    }
                },
                // @ts-ignore
                "hideBranding": true,
                "hideEventTypeDetails": false,
                "layout": "month_view"
            });
        })();
    }, []);

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-background">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center gap-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                            Book a Meeting<span className="text-primary italic"></span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Pick a time that works for you and let's discuss your project.
                        </p>
                    </div>

                    <div
                        id="my-cal-inline"
                        className="w-full min-h-[600px] border border-border rounded-3xl overflow-hidden bg-background/50 backdrop-blur-xl"
                    />
                </div>
            </div>
        </section>
    );
}
