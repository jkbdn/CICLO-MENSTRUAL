import { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomNav, TabKey } from "./src/components/BottomNav";
import {
  menstrualCycles,
  symptomRecords,
  tachycardiaEpisodes,
  today,
  userProfile
} from "./src/data/mockData";
import { ISODate, MenstrualCycle } from "./src/domain/types";
import { CalendarScreen } from "./src/screens/CalendarScreen";
import { ChartsScreen } from "./src/screens/ChartsScreen";
import { DashboardScreen } from "./src/screens/DashboardScreen";
import { LogScreen } from "./src/screens/LogScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { colors } from "./src/theme";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [cycles, setCycles] = useState<MenstrualCycle[]>(menstrualCycles);
  const [selectedDate, setSelectedDate] = useState<ISODate>(today);

  function markPeriodStart() {
    setCycles((current) => {
      if (current.some((cycle) => cycle.startDate === today && cycle.source === "real")) {
        return current;
      }

      return [
        ...current,
        {
          id: `cycle-${today}`,
          startDate: today,
          source: "real"
        }
      ];
    });
    setSelectedDate(today);
  }

  function markPeriodEnd() {
    setCycles((current) => {
      const latest = [...current]
        .filter((cycle) => cycle.source === "real" && cycle.startDate <= today)
        .sort((a, b) => b.startDate.localeCompare(a.startDate))[0];

      if (!latest) {
        return current;
      }

      return current.map((cycle) => (cycle.id === latest.id ? { ...cycle, endDate: today } : cycle));
    });
    setSelectedDate(today);
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {activeTab === "home" ? (
            <DashboardScreen
              cycles={cycles}
              profile={userProfile}
              symptoms={symptomRecords}
              tachycardiaEpisodes={tachycardiaEpisodes}
              today={today}
            />
          ) : null}
          {activeTab === "calendar" ? (
            <CalendarScreen
              cycles={cycles}
              onMarkPeriodEnd={markPeriodEnd}
              onMarkPeriodStart={markPeriodStart}
              onSelectDate={setSelectedDate}
              profile={userProfile}
              selectedDate={selectedDate}
              symptoms={symptomRecords}
              today={today}
            />
          ) : null}
          {activeTab === "log" ? <LogScreen today={today} /> : null}
          {activeTab === "charts" ? (
            <ChartsScreen
              cycles={cycles}
              profile={userProfile}
              symptoms={symptomRecords}
              tachycardiaEpisodes={tachycardiaEpisodes}
              today={today}
            />
          ) : null}
          {activeTab === "profile" ? <ProfileScreen profile={userProfile} /> : null}
        </View>
        <BottomNav active={activeTab} onChange={setActiveTab} />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1
  },
  root: {
    flex: 1
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1
  }
});
