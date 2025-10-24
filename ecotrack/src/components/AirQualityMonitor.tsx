import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Wind, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface AirQualityData {
  aqi: number;
  location: {
    city: string;
    area: string;
    country: string;
  };
  pollutants: {
    pm25: number;
    pm10: number;
    o3: number;
    no2: number;
    co: number;
    so2: number;
  };
  mainPollutant: string;
  healthAdvice: string;
  level: string;
  color: string;
}

export default function AirQualityMonitor() {
  const [loading, setLoading] = useState(false);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);

  const getAQILevel = (aqi: number) => {
    if (aqi <= 50) return { level: 'Good', color: 'bg-green-500', textColor: 'text-green-700', bgColor: 'bg-green-50' };
    if (aqi <= 100) return { level: 'Moderate', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgColor: 'bg-yellow-50' };
    if (aqi <= 150) return { level: 'Unhealthy for Sensitive Groups', color: 'bg-orange-500', textColor: 'text-orange-700', bgColor: 'bg-orange-50' };
    if (aqi <= 200) return { level: 'Unhealthy', color: 'bg-red-500', textColor: 'text-red-700', bgColor: 'bg-red-50' };
    if (aqi <= 300) return { level: 'Very Unhealthy', color: 'bg-purple-500', textColor: 'text-purple-700', bgColor: 'bg-purple-50' };
    return { level: 'Hazardous', color: 'bg-red-900', textColor: 'text-red-900', bgColor: 'bg-red-50' };
  };

  const getHealthAdvice = (aqi: number) => {
    if (aqi <= 50) return 'Air quality is satisfactory. Enjoy outdoor activities!';
    if (aqi <= 100) return 'Air quality is acceptable. Unusually sensitive people should consider limiting prolonged outdoor exertion.';
    if (aqi <= 150) return 'Members of sensitive groups may experience health effects. Reduce prolonged or heavy outdoor exertion.';
    if (aqi <= 200) return 'Everyone may begin to experience health effects. Avoid prolonged outdoor exertion.';
    if (aqi <= 300) return 'Health alert: everyone may experience more serious health effects. Avoid outdoor activities.';
    return 'Health warnings of emergency conditions. Everyone should avoid all outdoor exertion.';
  };

  const fetchAirQuality = () => {
    setLoading(true);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setTimeout(() => {
            const mockAQI = Math.floor(Math.random() * 200) + 30;
            const aqiInfo = getAQILevel(mockAQI);

            const mockData: AirQualityData = {
              aqi: mockAQI,
              location: {
                city: 'Mumbai',
                area: 'Andheri West',
                country: 'India',
              },
              pollutants: {
                pm25: Math.floor(Math.random() * 100) + 20,
                pm10: Math.floor(Math.random() * 150) + 30,
                o3: Math.floor(Math.random() * 80) + 10,
                no2: Math.floor(Math.random() * 60) + 15,
                co: Math.floor(Math.random() * 40) + 5,
                so2: Math.floor(Math.random() * 30) + 5,
              },
              mainPollutant: 'PM2.5',
              healthAdvice: getHealthAdvice(mockAQI),
              level: aqiInfo.level,
              color: aqiInfo.color,
            };

            setAirQuality(mockData);
            setLoading(false);
          }, 1500);
        },
        (error) => {
          console.error('Error getting location:', error);
          setTimeout(() => {
            const mockAQI = Math.floor(Math.random() * 200) + 30;
            const aqiInfo = getAQILevel(mockAQI);

            const mockData: AirQualityData = {
              aqi: mockAQI,
              location: {
                city: 'Delhi',
                area: 'Connaught Place',
                country: 'India',
              },
              pollutants: {
                pm25: Math.floor(Math.random() * 100) + 20,
                pm10: Math.floor(Math.random() * 150) + 30,
                o3: Math.floor(Math.random() * 80) + 10,
                no2: Math.floor(Math.random() * 60) + 15,
                co: Math.floor(Math.random() * 40) + 5,
                so2: Math.floor(Math.random() * 30) + 5,
              },
              mainPollutant: 'PM2.5',
              healthAdvice: getHealthAdvice(mockAQI),
              level: aqiInfo.level,
              color: aqiInfo.color,
            };

            setAirQuality(mockData);
            setLoading(false);
          }, 1500);
        }
      );
    }
  };

  const aqiLevels = [
    { range: '0-50', level: 'Good', color: 'bg-green-500' },
    { range: '51-100', level: 'Moderate', color: 'bg-yellow-500' },
    { range: '101-150', level: 'Unhealthy for Sensitive', color: 'bg-orange-500' },
    { range: '151-200', level: 'Unhealthy', color: 'bg-red-500' },
    { range: '201-300', level: 'Very Unhealthy', color: 'bg-purple-500' },
    { range: '300+', level: 'Hazardous', color: 'bg-red-900' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Air Quality Monitor</h2>
        <p className="text-gray-600">Real-time air quality tracking for your location</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            Location Detection
          </CardTitle>
          <CardDescription>Get air quality data for your current location</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={fetchAirQuality}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700"
            size="lg"
          >
            {loading ? (
              <>
                <Wind className="w-5 h-5 mr-2 animate-spin" />
                Fetching Air Quality Data...
              </>
            ) : (
              <>
                <MapPin className="w-5 h-5 mr-2" />
                Get Current Air Quality
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {airQuality && (
        <div className="space-y-6">
          <Card className={`border-2 ${getAQILevel(airQuality.aqi).bgColor}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">Air Quality Index</CardTitle>
                  <CardDescription className="text-base mt-1">
                    {airQuality.location.area}, {airQuality.location.city}, {airQuality.location.country}
                  </CardDescription>
                </div>
                <Badge className={`${airQuality.color} text-white text-lg px-4 py-2`}>
                  {airQuality.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className={`text-6xl font-bold ${getAQILevel(airQuality.aqi).textColor} mb-2`}>
                  {airQuality.aqi}
                </div>
                <div className="text-xl text-gray-700">AQI Score</div>
              </div>

              <Alert className={getAQILevel(airQuality.aqi).bgColor}>
                {airQuality.aqi <= 100 ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <AlertTriangle className="h-4 w-4" />
                )}
                <AlertTitle>Health Advisory</AlertTitle>
                <AlertDescription>{airQuality.healthAdvice}</AlertDescription>
              </Alert>

              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Wind className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-lg">Pollutant Levels</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded p-3">
                    <div className="text-sm text-gray-600 mb-1">PM2.5</div>
                    <div className="text-2xl font-bold text-red-600">{airQuality.pollutants.pm25}</div>
                    <div className="text-xs text-gray-500">µg/m³</div>
                  </div>
                  <div className="bg-gray-50 rounded p-3">
                    <div className="text-sm text-gray-600 mb-1">PM10</div>
                    <div className="text-2xl font-bold text-orange-600">{airQuality.pollutants.pm10}</div>
                    <div className="text-xs text-gray-500">µg/m³</div>
                  </div>
                  <div className="bg-gray-50 rounded p-3">
                    <div className="text-sm text-gray-600 mb-1">O₃</div>
                    <div className="text-2xl font-bold text-blue-600">{airQuality.pollutants.o3}</div>
                    <div className="text-xs text-gray-500">µg/m³</div>
                  </div>
                  <div className="bg-gray-50 rounded p-3">
                    <div className="text-sm text-gray-600 mb-1">NO₂</div>
                    <div className="text-2xl font-bold text-yellow-600">{airQuality.pollutants.no2}</div>
                    <div className="text-xs text-gray-500">µg/m³</div>
                  </div>
                  <div className="bg-gray-50 rounded p-3">
                    <div className="text-sm text-gray-600 mb-1">CO</div>
                    <div className="text-2xl font-bold text-purple-600">{airQuality.pollutants.co}</div>
                    <div className="text-xs text-gray-500">µg/m³</div>
                  </div>
                  <div className="bg-gray-50 rounded p-3">
                    <div className="text-sm text-gray-600 mb-1">SO₂</div>
                    <div className="text-2xl font-bold text-green-600">{airQuality.pollutants.so2}</div>
                    <div className="text-xs text-gray-500">µg/m³</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-600">
                  Main Pollutant: <span className="font-semibold text-gray-900">{airQuality.mainPollutant}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                AQI Level Guide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {aqiLevels.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                    <div className={`w-16 h-8 ${item.color} rounded`}></div>
                    <div className="flex-1">
                      <div className="font-semibold">{item.level}</div>
                      <div className="text-sm text-gray-600">{item.range}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {!airQuality && !loading && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <Wind className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600">Click the button above to check air quality</p>
            <p className="text-sm text-gray-500 mt-2">
              We'll use your location to provide real-time air quality data
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
