import java.io.*;
import java.util.*;

public class Main {
    // parcels[i] = {l, r}. Return the smallest total cost.
    static long cheapestRacks(int[][] parcels, long R, long F) {
        int n = parcels.length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            starts[i] = parcels[i][0];
            ends[i] = parcels[i][1];
            total += (ends[i] - starts[i]) * R;
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int[] freedOn = new int[n];
        int[] counts = new int[n];
        int top = 0, a = 0, b = 0;
        while (b < n) {
            int day = a < n ? Math.min(starts[a], ends[b]) : ends[b];
            int need = 0;
            while (a < n && starts[a] == day) { need++; a++; }
            while (b < n && ends[b] == day) { need--; b++; }
            if (need < 0) {
                freedOn[top] = day;
                counts[top++] = -need;  // viz: free
            }
            while (need > 0 && top > 0) {
                int take = Math.min(need, counts[top - 1]);
                total += take * Math.min((day - freedOn[top - 1]) * R, F);  // viz: reuse
                need -= take;
                counts[top - 1] -= take;
                if (counts[top - 1] == 0) top--;
            }
            if (need > 0) total += need * F;  // viz: fetch
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long R = in.nextLong();
        long F = in.nextLong();
        int[][] parcels = new int[n][2];
        for (int i = 0; i < n; i++) {
            parcels[i][0] = in.nextInt();
            parcels[i][1] = in.nextInt();
        }
        System.out.println(cheapestRacks(parcels, R, F));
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
