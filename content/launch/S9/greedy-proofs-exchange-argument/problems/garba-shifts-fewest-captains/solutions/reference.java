import java.io.*;
import java.util.*;

public class Main {
    // volunteer i is on duty on [l[i], r[i]], both ends included
    static int fewestCaptains(int[] l, int[] r) {
        int n = l.length;
        Integer[] byStart = new Integer[n], order = new Integer[n];
        for (int i = 0; i < n; i++) byStart[i] = order[i] = i;
        Arrays.sort(byStart, (a, b) -> Integer.compare(l[a], l[b]));
        Arrays.sort(order, (a, b) -> Integer.compare(r[a], r[b]));
        int at = 0, far = 0, reach = 0, captains = 0;
        for (int k = 0; k < n; k++) {
            int j = order[k];  // viz: look
            if (l[j] <= reach) continue;
            while (at < n && l[byStart[at]] <= r[j]) {
                far = Math.max(far, r[byStart[at]]);
                at++;
            }
            reach = far; captains++;  // viz: pick
        }
        return captains;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(fewestCaptains(l, r));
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
