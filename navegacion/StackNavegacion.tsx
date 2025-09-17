import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import Inicio from "../Pages/Inicio";
import Transferencias from "../Pages/Transferencias";
import Historico from "../Pages/Historico";

const Tab = createBottomTabNavigator();

const StackNavegacion = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Inicio" component={Inicio} />
        <Tab.Screen name="Transferir" component={Transferencias} />
        <Tab.Screen name="Histórial de trasnferencias" component={Historico} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default StackNavegacion;
