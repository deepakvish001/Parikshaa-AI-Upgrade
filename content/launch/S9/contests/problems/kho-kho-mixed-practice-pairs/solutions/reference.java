import java.io.*;
import java.util.*;

public class Main {
    static long countPairs(int[] school, int[] village) {
        int[] bySchool = new int[1001];
        int[] byVillage = new int[1001];
        int[] byBoth = new int[1001 * 1001];
        long total = 0;
        for (int i = 0; i < school.length; i++) {
            int s = school[i], v = village[i];
            int key = s * 1001 + v;
            total += i - bySchool[s] - byVillage[v] + byBoth[key];  // viz: add
            bySchool[s]++;
            byVillage[v]++;
            byBoth[key]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] school = new int[n];
        int[] village = new int[n];
        for (int i = 0; i < n; i++) {
            school[i] = in.nextInt();
            village[i] = in.nextInt();
        }
        System.out.println(countPairs(school, village));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
