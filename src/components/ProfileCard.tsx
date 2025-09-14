import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { PhotoCarousel } from "./PhotoCarousel";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

export function ProfileCard() {
  const services = [
    "Bridal Makeup",
    "Pre wedding Shoot",
    "Wedding Guest",
    "Event Styling",
    "Photoshoot Ready",
    "Traditional Look",
  ];

  return (
    <div className="max-w-md mx-auto">
      <Card className="overflow-hidden shadow-lg">
        <div className="relative">
          {/* Photo Carousel */}
          <PhotoCarousel />
        </div>

        <CardContent className="p-6">
          {/* Name and Title */}
          <div className="text-center mb-6">
            <h1 className="mb-2">Sahithi Karibandi</h1>
            <p className="text-muted-foreground mb-1">Professional Makeup Artist</p>
            <p className="text-sm text-muted-foreground">2+ Years Experience</p>
          </div>

          {/* Bio */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              Specializing in bridal and event makeup with a passion for enhancing natural beauty. 
              Creating stunning looks for your most special moments.
            </p>
          </div>

          {/* Services */}
          <div className="mb-6">
            <h3 className="mb-3">Services</h3>
            <div className="flex flex-wrap gap-2">
              {services.map((service, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {service}
                </Badge>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span>+91 81438 79687</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>sahithikaribandi.222@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>Available in Andhra pradesh, Telangana</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              className="flex-1"
              onClick={() => window.open('tel:+918143879687', '_self')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Book Now
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => window.open('https://instagram.com/glam_by_sahithi', '_blank')}
              className="hover:bg-pink-50 hover:border-pink-200"
            >
              <Instagram className="w-4 h-4" />
            </Button>
          </div>

          {/* Pricing Note */}
          <div className="mt-4 pt-4 border-t text-center">
            <p className="text-xs text-muted-foreground">
              Bridal packages starting from 10000 • Free consultation
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}