const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
    marginTop: 40,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#38bdf8",
    marginBottom: 12,
  },
  name: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#f8fafc",
  },
  role: {
    fontSize: 16,
    color: "#94a3b8",
    marginTop: 4,
  },
  skills: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  skillChip: {
    backgroundColor: "#1e293b",
    color: "#38bdf8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    margin: 6,
    fontSize: 14,
  },
});
