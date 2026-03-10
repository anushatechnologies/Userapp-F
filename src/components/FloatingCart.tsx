import React, { useEffect, useRef } from "react";
import {
View,
Text,
StyleSheet,
Pressable,
Animated
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";

const FloatingCart = () => {

const navigation = useNavigation<any>();
const { cart } = useCart();

const slideAnim = useRef(new Animated.Value(120)).current;

const totalItems = cart.reduce(
(sum, item) => sum + item.quantity,
0
);

const totalPrice = cart.reduce(
(sum, item) => sum + item.price * item.quantity,
0
);

useEffect(() => {

if (totalItems > 0) {

Animated.spring(slideAnim, {
toValue: 0,
useNativeDriver: true,
}).start();

} else {

Animated.spring(slideAnim, {
toValue: 120,
useNativeDriver: true,
}).start();

}

}, [totalItems]);

return (

<Animated.View
style={[
styles.container,
{ transform: [{ translateY: slideAnim }] }
]}
>

<Pressable
style={styles.cartBar}
onPress={() => navigation.navigate("Cart")}
>

<View>

<Text style={styles.items}>
{totalItems} items
</Text>

<Text style={styles.price}>
₹{totalPrice}
</Text>

</View>

<Text style={styles.viewCart}>
View Cart →
</Text>

</Pressable>

</Animated.View>

);

};

export default FloatingCart;

const styles = StyleSheet.create({

container: {
position: "absolute",
bottom: 0,
left: 0,
right: 0,
alignItems: "center",
},

cartBar: {
backgroundColor: "#0A8754",
width: "92%",
padding: 16,
borderRadius: 16,
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
marginBottom: 20,
elevation: 10,
},

items: {
color: "#fff",
fontWeight: "700",
fontSize: 15,
},

price: {
color: "#fff",
fontSize: 13,
},

viewCart: {
color: "#fff",
fontWeight: "700",
fontSize: 16,
}

});