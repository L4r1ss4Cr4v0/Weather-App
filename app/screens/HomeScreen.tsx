import weatherUseCaseFactory from "@/src/factory/weatherUseCaseFactory";
import { weatherScreenDTO } from "@/src/infra/DTOs/weatherDTO";
import { location } from "@/src/infra/types/types";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [data, setData] = useState<weatherScreenDTO>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    async function load() {
      try {
        const useCase = weatherUseCaseFactory();

        const location: location = {
          lat: -19.92083,
          lon: -43.93778,
        };

        const result = await useCase.execute(location);
        // const result = {
        //   city: "Mock",
        //   icon: "10n",
        //   tempC: 146,
        //   tempF: 295.59,
        //   weather: "Rain",
        // };

        console.log(result);

        setData(result);
      } catch (error) {
        setError("Erro ao buscar clima");
      }
    }

    load();
  }, []);

  const date = new Date();
  const formatDate = date.toLocaleDateString("pt");

  if (!error) {
    return (
      <SafeAreaView
        style={[style.container, { flex: 1, gap: 150 }]}
        onTouchStart={() => console.log("Change theme")}
      >
        <View style={style.container}>
          <Text style={{ fontSize: 30 }}>{data?.city}</Text>
          <Text style={style.dayText}>{formatDate}</Text>
        </View>

        <View style={[style.container, { gap: 10 }]}>
          <Image
            style={{ width: 150, height: 150 }}
            source={{
              uri: `https://openweathermap.org/payload/api/media/file/${data?.icon}.png`,
            }}
          />
          <Text style={style.tempText}>{data?.tempC}ºC</Text>
        </View>

        <Text style={{ fontSize: 25 }}>{data?.weather}</Text>
        <Text style={{ fontSize: 17 }}>
          {data?.tempC}ºC - {data?.tempF}ºF
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView>
      <Text>{error}</Text>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  cityText: {
    fontSize: 30,
  },
  dayText: {
    fontSize: 15,
  },
  tempText: {
    fontWeight: "bold",
    fontSize: 75,
  },
});
