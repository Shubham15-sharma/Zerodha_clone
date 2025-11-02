import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
// Added for safe area
import {SafeAreaView} from 'react-native-safe-area-context';
// Added for bottom nav icons
import {MaterialCommunityIcons} from '@expo/vector-icons';
// Icons for the profile list
import {
  Bell,
  Package,
  LogOut,
  LifeBuoy,
  BookText,
  Phone,
  UserPlus,
  FileText,
  IndianRupee,
  Lock,
  User,
  Settings,
} from 'lucide-react-native';

// --- TickerBlock Component (For Header) ---
const TickerBlock = ({symbol, price, change, changePercent}: any) => {
  const isNegative = change.startsWith('-');
  const changeString = `${change} (${changePercent})`;
  const colorStyle = isNegative ? styles.negativeText : styles.positiveText;

  return (
    <TouchableOpacity style={styles.tickerItem}>
      <View style={styles.tickerInfo}>
        <Text style={styles.tickerSymbol}>{symbol}</Text>
        <Text style={[styles.tickerPrice, colorStyle]}>{price}</Text>
      </View>
      <Text style={[styles.tickerChange, colorStyle]}>{changeString}</Text>
    </TouchableOpacity>
  );
};

// --- HeaderBar Component (Replaces missing MarketHeader) ---
const MarketHeader = () => {
  return (
    <View style={styles.headerBarContainer}>
      <View style={styles.tickersWrapper}>
        <TickerBlock
          symbol="NIFTY 50"
          price="25,722.10"
          change="-155.75"
          changePercent="-0.60%"
        />
        <TickerBlock
          symbol="NIFTY BANK"
          price="57,776.35"
          change="-254.75"
          changePercent="-0.4"
        />
      </View>
      <View style={styles.iconsWrapper}>
        <MaterialCommunityIcons name="cart-outline" size={24} color="#666" />
        <MaterialCommunityIcons
          name="chevron-down"
          size={28}
          color="#666"
          style={styles.iconSpacing}
        />
      </View>
    </View>
  );
};

// --- Main Profile Screen ---
export default function ProfileScreen() {
  const [privacyMode, setPrivacyMode] = useState(false);

  return (
    <SafeAreaView style={styles.safeContainer} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.container}>
        <MarketHeader />

        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <Text style={styles.userName}>Shubham Kumar Sharma</Text>
              <TouchableOpacity>
                <Bell size={20} color="#666" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View>
                <Text style={styles.profileId}>ZCE799</Text>
                <Text style={styles.profileEmail}>
                  shubhamkumarsharma2002@gmail.com
                </Text>
              </View>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>SK</Text>
              </View>
            </View>

            <View style={styles.privacyModeContainer}>
              <Text style={styles.privacyModeText}>Privacy mode</Text>
              <Switch
                value={privacyMode}
                onValueChange={setPrivacyMode}
                trackColor={{false: '#e0e0e0', true: '#387ed1'}}
                thumbColor="#fff"
              />
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Your account setup is complete and ready to transact. Happy
              investing!
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>

            <TouchableOpacity style={styles.menuItem}>
              <IndianRupee size={20} color="#666" />
              <Text style={styles.menuText}>Funds</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Lock size={20} color="#666" />
              <Text style={styles.menuText}>App Code</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <User size={20} color="#666" />
              <Text style={styles.menuText}>Profile</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Settings size={20} color="#666" />
              <Text style={styles.menuText}>Settings</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Package size={20} color="#666" />
              <Text style={styles.menuText}>Connected apps</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <LogOut size={20} color="#666" />
              <Text style={styles.menuText}>Logout</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Console</Text>
              <View style={styles.consoleIcon}>
                <View style={styles.consoleIconInner} />
              </View>
            </View>

            <View style={styles.consoleGrid}>
              <TouchableOpacity style={styles.consoleItem}>
                <Text style={styles.consoleText}>Portfolio</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.consoleItem}>
                <Text style={styles.consoleText}>Tradebook</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.consoleItem}>
                <Text style={styles.consoleText}>P&L</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.consoleItem}>
                <Text style={styles.consoleText}>Tax P&L</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.consoleItem}>
                <Text style={styles.consoleText}>Gift stocks</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.consoleItem}>
                <Text style={styles.consoleText}>Family</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.consoleItem}>
                <Text style={styles.consoleText}>Downloads</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>

            <TouchableOpacity style={styles.menuItem}>
              <LifeBuoy size={20} color="#666" />
              <Text style={styles.menuText}>Support portal</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <BookText size={20} color="#666" />
              <Text style={styles.menuText}>User manual</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Phone size={20} color="#666" />
              <Text style={styles.menuText}>Contact</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Others</Text>

            <TouchableOpacity style={styles.menuItem}>
              <UserPlus size={20} color="#666" />
              <Text style={styles.menuText}>Invite friends</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <FileText size={20} color="#666" />
              <Text style={styles.menuText}>Licenses</Text>
              <View style={styles.menuArrow} />
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.versionText}>Kite v3 b234</Text>
            <Text style={styles.zerodhaText}>⬜ ZERODHA</Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // --- Added Styles ---
  safeContainer: {
    flex: 1,
    backgroundColor: '#fff', // Match header background
  },
  headerBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tickersWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tickerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 16,
  },
  tickerInfo: {
    flexDirection: 'column',
  },
  tickerSymbol: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#424242',
  },
  tickerPrice: {
    fontSize: 13,
    color: '#424242',
    marginTop: 2,
  },
  tickerChange: {
    fontSize: 12,
    fontWeight: '500',
    alignSelf: 'flex-start',
    paddingTop: 2,
    marginLeft: 8,
  },
  iconsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginLeft: 16,
  },
  negativeText: {
    color: '#ef5350', // Red
  },
  positiveText: {
    color: '#26a69a', // Green
  },

  // --- Original ProfileScreen Styles ---
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  profileCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileId: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 12,
    color: '#999',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#d6e9f8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#387ed1',
  },
  privacyModeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  privacyModeText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  infoCard: {
    backgroundColor: '#fffbf0',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#eb5b3c',
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 16,
    paddingVertical: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
    paddingHorizontal: 16,
    paddingVertical: 12,
    textTransform: 'uppercase',
  },
  consoleIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#387ed1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  consoleIconInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    marginLeft: 16,
  },
  menuArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#999',
    transform: [{rotate: '-90deg'}],
  },
  consoleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  consoleItem: {
    paddingVertical: 8,
    paddingHorizontal: 0,
    marginRight: 16,
    marginBottom: 8,
  },
  consoleText: {
    fontSize: 14,
    color: '#387ed1',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 16,
  },
  versionText: {
    fontSize: 12,
    color: '#999',
  },
  zerodhaText: {
    fontSize: 16,
    color: '#ccc',
    fontWeight: '600',
    letterSpacing: 2,
  },
});